// The guide's landing page (/docs) and the head words of any topic page.
import type { Locale } from '@/shared/lib/i18n/languages';
import type {
  DocsHub,
  GuideKind,
  GuideLinkItem,
  JourneySteps,
  PageIndexSections,
  Topic,
} from '../guide-types';
import { facts } from '../kit/plugin';
import { agents } from '../text/catalogue';
import { journey } from '../text/guide/concepts';
import { PAGES, SECTIONS, type PageId } from '../text/guide/pages';
import { pick } from './lookups';

const pageLink = (id: PageId, locale: Locale): GuideLinkItem => ({
  target: { kind: 'page', id },
  name: pick(PAGES[id].name, locale),
  about: pick(PAGES[id].lead, locale),
});

const START: readonly PageId[] = ['guide', 'get-started', 'project-types', 'examples', 'questions'];
const MORE: readonly PageId[] = ['features', 'modes', 'configuration', 'refactor', 'changelog'];
/** In the order of the mark's blocks: top bar, orange block, column, bottom bar. */
const KINDS: readonly { kind: GuideKind; count: number }[] = [
  { kind: 'rules', count: facts.rules },
  { kind: 'skills', count: facts.skills },
  { kind: 'agents', count: facts.agents },
  { kind: 'checks', count: facts.events },
];
const AGENTS_ON_CARD = 4;

export function buildDocsHub(locale: Locale): DocsHub {
  return {
    start: START.map((id) => pageLink(id, locale)),
    kinds: KINDS.map(({ kind, count }) => {
      const { target, name, about } = pageLink(kind, locale);
      return { target, name, about, kind, count };
    }),
    agentNames: Object.keys(agents).slice(0, AGENTS_ON_CARD),
    more: MORE.map((id) => pageLink(id, locale)),
  };
}

export function buildTopic(id: PageId, locale: Locale): Topic {
  const page = PAGES[id];
  return {
    id,
    name: pick(page.name, locale),
    title: pick(page.title, locale),
    lead: pick(page.lead, locale),
  };
}

export function buildPageIndex(locale: Locale): PageIndexSections {
  return SECTIONS.map(({ title, pages }) => ({
    title: pick(title, locale),
    pages: pages.map((id) => pageLink(id, locale)),
  }));
}

export function buildJourney(locale: Locale): JourneySteps {
  return journey.map(({ who, what }) => ({ who: pick(who, locale), what: pick(what, locale) }));
}
