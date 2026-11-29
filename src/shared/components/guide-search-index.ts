// What the search in the header looks through: every page of NAV (its name in the page language and the words
// people type for it, in either language), every skill and every specialist of the kit by name. Pure data and
// one pure function, so the matching is tested without a browser.
import type { ParseKeys } from 'i18next';
import { NAV, type PageRoute } from '@/config/nav.config';
import { agentNames, skillNames } from '@/content/kit/plugin';
import { KEYWORDS } from '@/content/text/guide/keywords';

export type SearchTarget =
  | { kind: 'page'; id: string; to: PageRoute; label: string; words: string }
  | { kind: 'skill'; id: string; label: string; words: string }
  | { kind: 'agent'; id: string; label: string; words: string };

/** Lower-cases and folds Arabic spellings together, so "انشاء" finds "إنشاء" and "مهاره" finds "مهارة". */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');
}

const KEYWORDS_BY_ID: Readonly<Record<string, string | undefined>> = KEYWORDS;

/** "dash-create-table" is also found as "dash create table". */
function nameWords(name: string): string {
  return fold(`${name} ${name.replaceAll('-', ' ')}`);
}

export function buildSearchIndex(label: (key: ParseKeys) => string): SearchTarget[] {
  const pages: SearchTarget[] = NAV.map((item) => {
    const name = label(item.labelKey);
    return {
      kind: 'page',
      id: item.id,
      to: item.to,
      label: name,
      words: fold(`${name} ${KEYWORDS_BY_ID[item.id] ?? ''}`),
    };
  });
  const skills: SearchTarget[] = skillNames.map((name) => ({
    kind: 'skill',
    id: name,
    label: name,
    words: nameWords(name),
  }));
  const agents: SearchTarget[] = agentNames.map((name) => ({
    kind: 'agent',
    id: name,
    label: name,
    words: nameWords(name),
  }));
  return [...pages, ...skills, ...agents];
}

export const SEARCH_LIMIT = 8;

/**
 * The targets that hold every word of the query, best first: a name that starts with the first word, then a
 * name that holds it, then the rest; pages before skills before specialists. An empty query finds nothing.
 */
export function searchGuide(
  index: readonly SearchTarget[],
  query: string,
  limit = SEARCH_LIMIT,
): SearchTarget[] {
  const words = fold(query).split(/\s+/).filter(Boolean);
  const [first] = words;
  if (first === undefined) {
    return [];
  }
  const rank = (target: SearchTarget): number => {
    const name = fold(target.label);
    if (name.startsWith(first)) {
      return 0;
    }
    return name.includes(first) ? 1 : 2;
  };
  return index
    .filter((target) => words.every((word) => target.words.includes(word)))
    .map((target, order) => ({ target, order, rank: rank(target) }))
    .toSorted((a, b) => a.rank - b.rank || a.order - b.order)
    .slice(0, limit)
    .map(({ target }) => target);
}
