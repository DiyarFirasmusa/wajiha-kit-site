// The content seam of the guide: the only way pages, route loaders and the sitemap read the kit's skills,
// agents, rule files and checks. The kit is the CMS: scripts/kit-data.ts reads it at build time into
// src/content/kit/generated/, and the guide's own words about each entry live in src/content/text/.
// Everything here is async and takes the language, like the article API of the foundation.
//   - Slugs are lowercase ASCII kebab-case and stable: a skill or agent is its kit name, a rule file is
//     "<group>-<name>" (dashboard/variants/next/routing.md is "dashboard-next-routing"), a check is its hook
//     event in kebab-case ("pre-tool-use").
//   - resolve*Slug finds the stored spelling ignoring case, so a link in another case is redirected (one hop)
//     to the real page, and a slug that names nothing is a direct 404.
import { agentNames, hookEvents, ruleGroups, skillNames } from './kit/plugin';
import type { HookEvent } from './text/types';

export type GuideKind = 'skills' | 'agents' | 'rules' | 'checks';

export type RuleEntry = { slug: string; group: string; file: string };

/** "dashboard/variants/next" + "routing.md" is "dashboard-next-routing". */
export function ruleSlug(group: string, file: string): string {
  return `${group.replace('/variants', '').replaceAll('/', '-')}-${file.replace(/\.md$/, '')}`;
}

/** "PreToolUse" is "pre-tool-use". */
export function checkSlug(event: HookEvent): string {
  return event.replace(/(?!^)([A-Z])/g, '-$1').toLowerCase();
}

export const RULES: readonly RuleEntry[] = ruleGroups.flatMap(({ group, names }) =>
  names.map((file) => ({ slug: ruleSlug(group, file), group, file })),
);

const SLUGS: Record<GuideKind, readonly string[]> = {
  skills: skillNames,
  agents: agentNames,
  rules: RULES.map((rule) => rule.slug),
  checks: hookEvents.map(checkSlug),
};

function resolver(kind: GuideKind) {
  return async (slug: string): Promise<string | undefined> => {
    const list = SLUGS[kind];
    const wanted = slug.toLowerCase();
    return list.find((stored) => stored === slug) ?? list.find((stored) => stored === wanted);
  };
}

export const resolveSkillSlug = resolver('skills');
export const resolveAgentSlug = resolver('agents');
export const resolveRuleSlug = resolver('rules');
export const resolveCheckSlug = resolver('checks');

/** Every guide entry with a slug, for the sitemap. */
export async function listGuideEntries(): Promise<{ kind: GuideKind; slug: string }[]> {
  return (Object.keys(SLUGS) as GuideKind[]).flatMap((kind) =>
    SLUGS[kind].map((slug) => ({ kind, slug })),
  );
}

/** The event a check slug names. */
export function eventOfCheck(slug: string): HookEvent | undefined {
  return hookEvents.find((event) => checkSlug(event) === slug);
}

/** The rule file a rule slug names. */
export function ruleOf(slug: string): RuleEntry | undefined {
  return RULES.find((rule) => rule.slug === slug);
}
