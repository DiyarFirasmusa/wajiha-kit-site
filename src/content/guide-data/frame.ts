// What every guide page's frame shows around its body: the docs tree, the trail, the head (title and summary),
// previous and next, and the page's <title> label and description, worked out as the live site's DocPage did.
import { siteName } from '@/config/site.config';
import type { Locale } from '@/shared/lib/i18n/languages';
import { RULES } from '../guide-slugs';
import type {
  GuideFrameData,
  GuideKind,
  GuideLinkItem,
  GuideTarget,
  TreeGroup,
  TreeGroupId,
  TreeLeaf,
} from '../guide-types';
import { agents, skillGroups } from '../text/catalogue';
import { KEYWORDS } from '../text/guide/keywords';
import { PAGES, SECTIONS, type PageId } from '../text/guide/pages';
import { hookPurpose } from '../text/guide/purpose';
import { ruleGuides } from '../text/guide/rules';
import { content } from '../text/index';
import { agentLink, checkLink, HOOK_ORDER, need, pick, skillLink } from './lookups';

/** The tree's and the pager's key of a page: "page:docs", "skills:review". */
export const keyOf = (target: GuideTarget): string =>
  target.kind === 'page' ? `page:${target.id}` : `${target.kind}:${target.slug}`;

const SECTION_OF: Record<GuideKind, PageId> = {
  skills: 'skills',
  agents: 'agents',
  rules: 'rules',
  checks: 'checks',
};

const KIND_PAGES = new Set<PageId>(['skills', 'agents', 'rules', 'checks']);

const pageLink = (id: PageId, locale: Locale): GuideLinkItem => ({
  target: { kind: 'page', id },
  name: pick(PAGES[id].name, locale),
  about: pick(PAGES[id].lead, locale),
});

/** One entry of a kind, with what tells it apart from another of the same name (a rule's group). */
interface Sibling extends GuideLinkItem {
  among: string | undefined;
}

function ruleSiblings(locale: Locale): Sibling[] {
  return RULES.map(({ slug, group, file }) => ({
    target: { kind: 'rules', slug },
    name: file,
    about: pick(
      need(ruleGuides[`${group}/${file}`], `ruleGuides entry for ${group}/${file}`),
      locale,
    ),
    among: content[locale].rules.groups[group] ?? group,
  }));
}

const plain = (link: GuideLinkItem): Sibling => ({ ...link, among: undefined });

const strip = ({ target, name, about }: GuideLinkItem): GuideLinkItem => ({ target, name, about });

/** The pages of this kind, in their order: the pager walks them. */
function siblingsOf(kind: GuideTarget['kind'], locale: Locale): Sibling[] {
  switch (kind) {
    case 'page':
      return SECTIONS.flatMap(({ pages }) => pages).map((id) => plain(pageLink(id, locale)));
    case 'skills':
      return skillGroups.flatMap(({ skills }) =>
        Object.keys(skills).map((slug) => plain(skillLink(slug, locale))),
      );
    case 'agents':
      return Object.keys(agents).map((slug) => plain(agentLink(slug, locale)));
    case 'rules':
      return ruleSiblings(locale);
    case 'checks':
      return HOOK_ORDER.map((event) => plain(checkLink(event, locale)));
  }
}

const leaf = (link: GuideLinkItem, under: string | undefined, extra: string): TreeLeaf => ({
  ...link,
  key: keyOf(link.target),
  under,
  search: `${link.name} ${link.about} ${extra}`.toLowerCase(),
});

function treeLeaves(locale: Locale): Record<TreeGroupId, TreeLeaf[]> {
  const pages = (ids: PageId[]): TreeLeaf[] =>
    ids.map((id) => leaf(pageLink(id, locale), undefined, KEYWORDS[id]));
  return {
    start: pages(SECTIONS.slice(0, 2).flatMap(({ pages: ids }) => ids)),
    // The four kinds have their own groups below.
    advanced: pages(
      SECTIONS.slice(2)
        .flatMap(({ pages: ids }) => ids)
        .filter((id) => !KIND_PAGES.has(id)),
    ),
    skills: skillGroups.flatMap(({ title, skills }) =>
      Object.keys(skills).map((slug, index) =>
        leaf(skillLink(slug, locale), index === 0 ? pick(title, locale) : undefined, ''),
      ),
    ),
    agents: Object.keys(agents).map((slug) => leaf(agentLink(slug, locale), undefined, '')),
    rules: ruleSiblings(locale).map((rule, index, all) =>
      leaf(rule, index === 0 || all[index - 1]?.among !== rule.among ? rule.among : undefined, ''),
    ),
    checks: HOOK_ORDER.map((event) =>
      leaf({ ...checkLink(event, locale), about: pick(hookPurpose[event], locale) }, undefined, ''),
    ),
  };
}

const GROUP_ORDER: readonly TreeGroupId[] = [
  'start',
  'advanced',
  'skills',
  'agents',
  'rules',
  'checks',
];

function buildTree(here: GuideTarget, locale: Locale): TreeGroup[] {
  const leaves = treeLeaves(locale);
  const hereKey = keyOf(here);
  return GROUP_ORDER.map((id) => {
    const holdsHere = leaves[id].some((item) => item.key === hereKey);
    const sameKind = id === here.kind;
    return { id, leaves: leaves[id], open: holdsHere || sameKind };
  });
}

/** A short description is padded with the page's place in the guide, so it is never a bare tagline. */
const PART_OF = {
  en: (ended: string, brand: string, section: string) =>
    `${ended} Part of the ${brand} guide: ${section}.`,
  ar: (ended: string, brand: string, section: string) =>
    `${ended} من دليل ${brand}، قسم ${section}.`,
} satisfies Record<Locale, (ended: string, brand: string, section: string) => string>;

const SHORT_DESCRIPTION = 70;
const LONGEST_DESCRIPTION = 160;

export function describe(summary: string, section: string, locale: Locale): string {
  const ended = summary.trim().replace(/[.؟?!:]*$/u, '.');
  const padded =
    summary.length < SHORT_DESCRIPTION
      ? PART_OF[locale](ended, siteName(locale), section)
      : summary;
  return padded.length > LONGEST_DESCRIPTION
    ? `${padded.slice(0, LONGEST_DESCRIPTION - 3).replace(/\s+\S*$/, '')}…`
    : padded;
}

/** The frame of the guide page `here`, in `locale`. Throws for a page the guide does not list. */
export function buildFrame(here: GuideTarget, locale: Locale): GuideFrameData {
  const section: PageId = here.kind === 'page' ? here.id : SECTION_OF[here.kind];
  const info = PAGES[section];
  const sectionName = pick(info.name, locale);
  const siblings = siblingsOf(here.kind, locale);
  const hereKey = keyOf(here);
  const at = siblings.findIndex((sibling) => keyOf(sibling.target) === hereKey);
  const self = siblings[at];
  if (self === undefined) {
    throw new Error(`The guide lists no page ${hereKey}.`);
  }
  const isEntry = here.kind !== 'page';
  const label = isEntry
    ? `${self.name}: ${sectionName}${self.among ? ` (${self.among})` : ''}`
    : sectionName;
  const before = siblings[at - 1];
  const after = siblings[at + 1];
  return {
    here: hereKey,
    section,
    sectionName,
    trail: [
      ...(section === 'docs'
        ? []
        : [{ name: pick(PAGES.docs.name, locale), target: { kind: 'page', id: 'docs' } as const }]),
      ...(isEntry ? [{ name: sectionName, target: { kind: 'page', id: section } as const }] : []),
      { name: isEntry ? self.name : sectionName, target: here },
    ],
    title: isEntry ? self.name : pick(info.title, locale),
    titleIsName: isEntry,
    summary: self.about,
    previous: before ? strip(before) : undefined,
    next: after ? strip(after) : undefined,
    tree: buildTree(here, locale),
    meta: { title: label, description: describe(self.about, sectionName, locale) },
  };
}
