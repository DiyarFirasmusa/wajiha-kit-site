import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { getGuideBasics } from './guide';

describe('getGuideBasics', () => {
  it.each(LOCALES)('gives the five steps and every title in %s', async (locale) => {
    const topic = await getGuideBasics(locale);
    expect(topic.youDo.steps).toHaveLength(5);
    const titles = [
      topic.problem.title,
      topic.answer.title,
      topic.youDo.title,
      topic.youGet.title,
      topic.expect.title,
      topic.fit.title,
    ];
    expect(new Set(titles).size).toBe(titles.length);
    expect(topic.fit.items.length).toBeGreaterThan(0);
  });
});
