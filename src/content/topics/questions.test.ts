import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { faqPage, getQuestions } from './questions';

const ISOLATE = new RegExp(`[${String.fromCharCode(0x2066)}-${String.fromCharCode(0x2069)}]`);

describe('getQuestions', () => {
  it.each(LOCALES)('gives every question with its answer in %s', async (locale) => {
    const topic = await getQuestions(locale);
    for (const { question, answer } of [...topic.before, ...topic.fair.items, ...topic.problems]) {
      expect(question).not.toBe('');
      expect(answer).not.toBe('');
    }
    expect(topic.issuesUrl).toMatch(/^https:\/\/github\.com\/.+\/issues$/);
  });

  it.each(LOCALES)('hands search engines every question as plain text in %s', async (locale) => {
    const topic = await getQuestions(locale);
    const faq = faqPage(topic);
    const entries = faq.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    expect(entries).toHaveLength(
      topic.before.length + topic.fair.items.length + topic.problems.length,
    );
    for (const { name, acceptedAnswer } of entries) {
      expect(name).not.toMatch(ISOLATE);
      expect(acceptedAnswer.text).not.toMatch(ISOLATE);
    }
  });
});
