// The content seam of the guide: the only way pages, route loaders and the sitemap read the kit's skills,
// agents, rule files and checks, and the words of the guide's own pages. The kit is the CMS: scripts/kit-data.ts
// reads it at build time into .kit-data/, and the guide's own words about each entry live in src/content/text/.
// Everything here is async and takes the language, like the article API of the foundation, and returns plain
// strings in that language.
//   - The slugs (guide-slugs.ts) are small and load with this file. The words load on demand: every call below
//     imports src/content/guide-data/ when it runs, so they stay out of the entry script, and each kit file's
//     HTML is a chunk of its own (loadReferences).
//   - resolve*Slug finds the stored spelling ignoring case, so a link in another case is redirected (one hop)
//     to the real page, and a slug that names nothing is a direct 404.
import type { Locale } from '@/shared/lib/i18n/languages';
import { SLUGS } from './guide-slugs';
import type {
  AgentEntry,
  AgentListing,
  CheckEntry,
  CheckListing,
  DocsHub,
  GuideFrameData,
  GuideKind,
  GuideTarget,
  JourneySteps,
  PageId,
  PageIndexSections,
  RuleEntry,
  RuleListing,
  SkillEntry,
  SkillListing,
  Topic,
} from './guide-types';

export type { GuideKind } from './guide-types';
export { checkSlug, eventOfCheck, RULE_SEGMENTS, RULES, ruleOf, ruleSlug } from './guide-slugs';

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

/**
 * The frame around a guide page: the docs tree, the trail, the head's title and summary, previous and next, and
 * the page's <title> label and description. `here` is the page itself: `{ kind: 'page', id: 'docs' }` for a topic
 * page, `{ kind: 'skills', slug: 'review' }` for an entry (the slug must exist: resolve it first).
 */
export async function getGuideFrame(here: GuideTarget, locale: Locale): Promise<GuideFrameData> {
  const { buildFrame } = await import('./guide-data/frame');
  return buildFrame(here, locale);
}

/** A topic page's name, title and lead (the head of /guide, /get-started, ...). */
export async function getTopic(id: PageId, locale: Locale): Promise<Topic> {
  const { buildTopic } = await import('./guide-data/docs');
  return buildTopic(id, locale);
}

/** Every page of the guide by section (the PageIndex block). */
export async function getPageIndex(locale: Locale): Promise<PageIndexSections> {
  const { buildPageIndex } = await import('./guide-data/docs');
  return buildPageIndex(locale);
}

/** One request from the sentence to the link, step by step (the Journey block). */
export async function getJourney(locale: Locale): Promise<JourneySteps> {
  const { buildJourney } = await import('./guide-data/docs');
  return buildJourney(locale);
}

/** The cards and lists of the guide's landing page, /docs. */
export async function getDocsHub(locale: Locale): Promise<DocsHub> {
  const { buildDocsHub } = await import('./guide-data/docs');
  return buildDocsHub(locale);
}

export async function listSkills(locale: Locale): Promise<SkillListing> {
  const { buildSkillListing } = await import('./guide-data/skills');
  return buildSkillListing(locale);
}

/** One skill with the HTML of its kit files, or undefined. The slug must be the stored spelling. */
export async function getSkill(slug: string, locale: Locale): Promise<SkillEntry | undefined> {
  const { buildSkill } = await import('./guide-data/skills');
  return buildSkill(slug, locale);
}

export async function listAgents(locale: Locale): Promise<AgentListing> {
  const { buildAgentListing } = await import('./guide-data/agents');
  return buildAgentListing(locale);
}

export async function getAgent(slug: string, locale: Locale): Promise<AgentEntry | undefined> {
  const { buildAgent } = await import('./guide-data/agents');
  return buildAgent(slug, locale);
}

export async function listRules(locale: Locale): Promise<RuleListing> {
  const { buildRuleListing } = await import('./guide-data/rules');
  return buildRuleListing(locale);
}

export async function getRule(slug: string, locale: Locale): Promise<RuleEntry | undefined> {
  const { buildRule } = await import('./guide-data/rules');
  return buildRule(slug, locale);
}

export async function listChecks(locale: Locale): Promise<CheckListing> {
  const { buildCheckListing } = await import('./guide-data/checks');
  return buildCheckListing(locale);
}

export async function getCheck(slug: string, locale: Locale): Promise<CheckEntry | undefined> {
  const { buildCheck } = await import('./guide-data/checks');
  return buildCheck(slug, locale);
}

/**
 * The HTML of kit files a topic page shows in a Source fold (CHANGELOG.md, an output style), by their path in the
 * kit's repository. Each file is its own chunk.
 */
export async function getKitFiles(files: string[]): Promise<Record<string, string>> {
  const { loadReferences } = await import('./kit/reference');
  return loadReferences(files);
}
