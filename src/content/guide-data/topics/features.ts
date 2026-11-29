// The prose of /features (Everything it does) in one language: the counts of what the kit holds, and each group of
// features with the page that explains it. Loaded on demand by src/content/topics/features.ts.
import type { Locale } from '@/shared/lib/i18n/languages';
import type { PageId } from '../../guide-types';
import { facts } from '../../kit/plugin';
import { content } from '../../text/index';

/** U+200E, U+200F and U+2066 to U+2069, built from char codes so no invisible character lives in this source file. */
const ISOLATES = new RegExp(
  `[${String.fromCharCode(0x200e, 0x200f, 0x2066)}-${String.fromCharCode(0x2069)}]`,
  'g',
);

/**
 * The anchor of a section the live site made from its title (lower case, words joined by dashes, the marks that keep
 * Latin words in order dropped), so a shared link to a part of the page keeps working.
 */
export const anchorOf = (title: string): string =>
  title
    .toLowerCase()
    .replace(ISOLATES, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');

/** The page that explains each group, in the order of the groups; none for a group no page covers. */
const DETAIL: readonly (PageId | undefined)[] = [
  'get-started',
  'rules',
  'checks',
  'checks',
  'rules',
  undefined,
  'project-types',
  'configuration',
];

export interface FeaturesTopic {
  inventory: { title: string; items: { amount: number; label: string }[] };
  groups: {
    id: string;
    title: string;
    items: { name: string; text: string }[];
    detail: PageId | undefined;
  }[];
}

export function buildFeatures(locale: Locale): FeaturesTopic {
  const { box, features } = content[locale];
  return {
    inventory: {
      title: box.title,
      items: box.contents(facts).map(([amount, label]) => ({ amount, label })),
    },
    groups: features.groups.map(({ title, items }, index) => ({
      id: anchorOf(title),
      title,
      items: items.map(([name, text]) => ({ name, text })),
      detail: DETAIL[index],
    })),
  };
}
