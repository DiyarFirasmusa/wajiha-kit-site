import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { SLUGS } from '../guide-slugs';
import { getExamples } from './examples';

describe('getExamples', () => {
  it.each(LOCALES)('links only skills the kit has, under unique anchors, in %s', async (locale) => {
    const topic = await getExamples(locale);
    const ids = topic.recipes.map(({ id }) => id);
    expect(new Set([...ids, 'full', 'projects']).size).toBe(ids.length + 2);
    for (const { items } of topic.recipes) {
      for (const { skills } of items) {
        for (const skill of skills) {
          expect(SLUGS.skills).toContain(skill);
        }
      }
    }
    for (const { href, name } of topic.projects) {
      expect(href).toMatch(new RegExp(`/tree/main/examples/${name}$`));
    }
  });
});
