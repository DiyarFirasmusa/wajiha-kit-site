// The specialists list and one specialist's page.
import type { Locale } from '@/shared/lib/i18n/languages';
import type { AgentEntry, AgentListing } from '../guide-types';
import { agentFacts } from '../kit/plugin-details';
import { agentReference, loadReferences } from '../kit/reference';
import { agents } from '../text/catalogue';
import { agentGuides } from '../text/guide/agents';
import { agentPurpose } from '../text/guide/purpose';
import { githubBlob, need, pick, skillLink } from './lookups';

export function buildAgentListing(locale: Locale): AgentListing {
  return {
    agents: Object.keys(agents).map((slug) => {
      const guide = need(agentGuides[slug], `agent guide for ${slug}`);
      return {
        target: { kind: 'agents', slug },
        name: slug,
        about: pick(guide.plain, locale),
        say: pick(guide.ask, locale),
      };
    }),
  };
}

/** One specialist's page, with the HTML of its file; undefined for a slug that names no specialist. */
export async function buildAgent(slug: string, locale: Locale): Promise<AgentEntry | undefined> {
  const guide = agentGuides[slug];
  const reference = agentReference[slug];
  if (guide === undefined || reference === undefined) {
    return undefined;
  }
  const purpose = need(agentPurpose[slug], `agentPurpose entry for ${slug}`);
  const facts = need(agentFacts[slug], `agentFacts entry for ${slug}`);
  const file = `plugins/wajiha-kit/agents/${slug}.md`;
  const html = await loadReferences([file]);
  return {
    slug,
    model: facts.model,
    edits: facts.edits,
    effort: reference.effort,
    plain: pick(guide.plain, locale),
    why: pick(purpose.why, locale),
    when: pick(purpose.when, locale),
    ask: pick(guide.ask, locale),
    checks: guide.checks.map((check) => pick(check, locale)),
    returns: pick(guide.returns, locale),
    skills: reference.skills.map((skill) => skillLink(skill, locale)),
    matches: reference.matches,
    tools: reference.tools,
    source: { file, name: `${slug}.md`, html: need(html[file], `HTML for ${file}`) },
    githubUrl: githubBlob(file),
  };
}
