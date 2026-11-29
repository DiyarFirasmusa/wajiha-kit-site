import type { TreeGroup } from '@/content/guide-types';
import { fold } from '@/shared/components/guide-search-index';

/** The words of a query, folded the way the header's search folds them ("انشاء" finds "إنشاء"). */
export function queryWords(query: string): string[] {
  return fold(query).split(/\s+/).filter(Boolean);
}

/** The keys of the leaves that hold every word, or undefined when there are no words (nothing is filtered). */
export function matchingLeaves(
  groups: readonly TreeGroup[],
  query: string,
): Set<string> | undefined {
  const words = queryWords(query);
  if (words.length === 0) {
    return undefined;
  }
  return new Set(
    groups
      .flatMap(({ leaves }) => leaves)
      .filter(({ search }) => {
        const text = fold(search);
        return words.every((word) => text.includes(word));
      })
      .map(({ key }) => key),
  );
}
