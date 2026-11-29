import { describe, expect, it } from 'vitest';
import type { TreeGroup } from '@/content/guide-types';
import { matchingLeaves, queryWords } from './tree-filter';

const leaf = (key: string, search: string) => ({
  key,
  search,
  under: undefined,
  name: key,
  about: '',
  target: { kind: 'skills', slug: key } as const,
});

const GROUPS: TreeGroup[] = [
  {
    id: 'skills',
    open: true,
    leaves: [
      leaf('dash-create-table', 'dash-create-table builds a table of records'),
      leaf('create-form', 'create-form إنشاء نموذج'),
    ],
  },
];

describe('the docs tree search', () => {
  it('filters nothing for an empty or blank query', () => {
    expect(matchingLeaves(GROUPS, '')).toBeUndefined();
    expect(matchingLeaves(GROUPS, '   ')).toBeUndefined();
  });

  it('keeps the leaves that hold every word, in any case', () => {
    expect(matchingLeaves(GROUPS, 'TABLE records')).toEqual(new Set(['dash-create-table']));
    expect(matchingLeaves(GROUPS, 'table form')).toEqual(new Set());
  });

  it('finds Arabic words spelled without their marks ("انشاء" finds "إنشاء")', () => {
    expect(queryWords(' انشاء  نموذج ')).toEqual(['انشاء', 'نموذج']);
    expect(matchingLeaves(GROUPS, 'انشاء')).toEqual(new Set(['create-form']));
  });
});
