import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { getConfiguration } from './configuration';

describe('getConfiguration', () => {
  it.each(LOCALES)('gives the example, every key and each starting file in %s', async (locale) => {
    const topic = await getConfiguration(locale);
    expect(() => JSON.parse(topic.sample)).not.toThrow();
    const ids = topic.groups.map(({ id }) => id);
    expect(new Set([...ids, 'intro', 'example', 'shipped']).size).toBe(ids.length + 3);
    expect(topic.shipped.length).toBeGreaterThan(0);
    for (const { json } of topic.shipped) {
      expect(() => JSON.parse(json)).not.toThrow();
    }
  });
});
