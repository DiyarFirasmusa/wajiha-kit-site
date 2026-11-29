// The rules list and one rule file's page.
import type { Locale } from '@/shared/lib/i18n/languages';
import { ruleOf, ruleSlug } from '../guide-slugs';
import type { PathKind, RuleEntry, RuleListing } from '../guide-types';
import { ruleFiles } from '../kit/plugin-details';
import { loadReferences } from '../kit/reference';
import { projects } from '../text/guide/projects';
import { rulePurpose } from '../text/guide/purpose';
import { ruleGuides } from '../text/guide/rules';
import { content } from '../text/index';
import { githubBlob, need, pick } from './lookups';

// A rule's paths in plain words: a reader sees "screen files", not a pattern like **/*.{jsx,tsx}. The exact paths
// are on each rule's page. The first kinds found say enough.
const KINDS: readonly [RegExp, PathKind][] = [
  [/^src\/|\*\*\/\*$|^\*\*$/, 'source'],
  [/\.(tsx|jsx|vue|svelte)|components|pages|routes/, 'screen'],
  [/test|spec|e2e/, 'test'],
  [/\.(css|scss)|styles?/, 'style'],
  [/api|services?|auth|query|queries|hooks?/, 'data'],
  [/\.(json|ya?ml)|config/, 'settings'],
  [/\.mdx?|docs/, 'docs'],
  [/\.(ts|js|mjs)/, 'code'],
];
const KINDS_SHOWN = 3;

/** The kinds of file a rule's paths cover, at most three; empty when none is recognised. */
export function pathKinds(paths: string[]): PathKind[] {
  const text = paths.join(' ');
  return KINDS.filter(([pattern]) => pattern.test(text))
    .map(([, kind]) => kind)
    .slice(0, KINDS_SHOWN);
}

export function buildRuleListing(locale: Locale): RuleListing {
  return {
    groups: Object.entries(ruleFiles).map(([group, files]) => ({
      id: group.replaceAll('/', '-'),
      title: content[locale].rules.groups[group] ?? group,
      rules: files.map(({ key, name, paths }) => ({
        target: { kind: 'rules', slug: ruleSlug(group, name) },
        name: name.replace(/\.md$/, ''),
        about: pick(need(ruleGuides[key], `ruleGuides entry for ${key}`), locale),
        loads: paths.length > 0 ? pathKinds(paths) : 'always',
      })),
    })),
  };
}

/** One rule file's page, with its HTML; undefined for a slug that names no rule file. */
export async function buildRule(slug: string, locale: Locale): Promise<RuleEntry | undefined> {
  const ref = ruleOf(slug);
  if (ref === undefined) {
    return undefined;
  }
  const { group, file } = ref;
  const key = `${group}/${file}`;
  const rule = need(
    ruleFiles[group]?.find((candidate) => candidate.key === key),
    `rule file ${key} in kit-details.json`,
  );
  const path = `plugins/wajiha-kit/templates/${group}/rules/${file}`;
  const html = await loadReferences([path]);
  const groups = content[locale].rules.groups;
  return {
    slug,
    file,
    groupTitle: groups[group] ?? group,
    installedFor:
      group === 'shared'
        ? []
        : group.includes('/')
          ? [groups[group] ?? group]
          : projects
              .filter(({ rules }) => rules.includes(group))
              .map((project) => pick(project.name, locale)),
    why: pick(need(rulePurpose[key], `rulePurpose entry for ${key}`), locale),
    paths: rule.paths,
    source: { file: path, name: file, html: need(html[path], `HTML for ${path}`) },
    githubUrl: githubBlob(path),
  };
}
