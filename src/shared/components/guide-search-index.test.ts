import { describe, expect, it } from 'vitest';
import { NAV } from '@/config/nav.config';
import { agentNames, skillNames } from '@/content/kit/plugin';
import { getFixedT } from '@/shared/lib/i18n/create-i18n';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { buildSearchIndex, fold, SEARCH_LIMIT, searchGuide } from './guide-search-index';

describe('fold', () => {
  it('lower-cases and folds Arabic spellings together', () => {
    expect(fold('Table')).toBe('table');
    expect(fold('إنشاء')).toBe(fold('انشاء'));
    expect(fold('مهارة')).toBe(fold('مهاره'));
    expect(fold('مَهارة')).toBe(fold('مهارة'));
  });
});

describe('searchGuide', () => {
  const index = buildSearchIndex((key) => getFixedT('en')(key));

  it('holds every NAV page in the page language, every skill and every specialist', () => {
    for (const locale of LOCALES) {
      const t = getFixedT(locale);
      const localized = buildSearchIndex((key) => t(key));
      for (const item of NAV) {
        expect(localized).toContainEqual(
          expect.objectContaining({ kind: 'page', id: item.id, label: t(item.labelKey) }),
        );
      }
    }
    expect(index.filter((target) => target.kind === 'skill').map((target) => target.id)).toEqual(
      skillNames,
    );
    expect(index.filter((target) => target.kind === 'agent').map((target) => target.id)).toEqual(
      agentNames,
    );
  });

  it('finds nothing for an empty query', () => {
    expect(searchGuide(index, '')).toEqual([]);
    expect(searchGuide(index, '   ')).toEqual([]);
  });

  it('finds a page by its name and by a word people type for it, in either language', () => {
    expect(searchGuide(index, 'questions')[0]).toMatchObject({ kind: 'page', id: 'questions' });
    expect(searchGuide(index, 'cookies').map((target) => target.id)).toContain('privacy');
    // An Arabic word on an English page, spelled without its hamza.
    expect(searchGuide(index, 'امان').map((target) => target.id)).toContain('checks');
  });

  it('finds a skill by a part of its name, with or without the dashes', () => {
    const table = skillNames.find((name) => name.includes('-'));
    expect(table).toBeDefined();
    const name = table ?? '';
    const spaced = name.replaceAll('-', ' ');
    expect(searchGuide(index, name).map((target) => target.id)).toContain(name);
    expect(searchGuide(index, spaced).map((target) => target.id)).toContain(name);
  });

  it('needs every word to match, ranks names that start with the word first, and stops at the limit', () => {
    expect(searchGuide(index, 'questions nothing-like-this')).toEqual([]);
    const found = searchGuide(index, 'a');
    expect(found.length).toBeLessThanOrEqual(SEARCH_LIMIT);
    for (const target of found.slice(0, 1)) {
      expect(fold(target.label).startsWith('a')).toBe(true);
    }
  });
});
