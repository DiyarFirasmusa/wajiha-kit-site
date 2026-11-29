import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { SLUGS } from '../guide-slugs';
import { getProjectTypes } from './project-types';

describe('getProjectTypes', () => {
  it.each(LOCALES)('lists the new project kinds, each with rules, in %s', async (locale) => {
    const kinds = await getProjectTypes(locale);
    expect(kinds.map(({ id }) => id)).toEqual(['website', 'dashboard', 'fullstack']);
    for (const kind of kinds) {
      expect(kind.rules.length).toBeGreaterThan(0);
      expect(new Set(kind.rules).size).toBe(kind.rules.length);
      for (const skill of kind.ownSkills) {
        expect(SLUGS.skills).toContain(skill);
      }
    }
  });
});
