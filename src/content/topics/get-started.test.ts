import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { getGetStarted } from './get-started';

describe('getGetStarted', () => {
  it.each(LOCALES)('gives the install message and the setup questions in %s', async (locale) => {
    const topic = await getGetStarted(locale);
    const message = topic.install.find(({ copy }) => copy?.message === true);
    expect(message?.copy?.text).toContain('claude plugin install wajiha-kit@wajiha-kit');
    expect(topic.questions.length).toBeGreaterThan(0);
    for (const { question, answers } of topic.questions) {
      expect(question).not.toBe('');
      expect(answers.length).toBeGreaterThan(0);
    }
    for (const { command } of topic.maintenance) {
      expect(command).toMatch(/^claude plugin /);
    }
  });

  it('gives every language different words for the same steps', async () => {
    const [first, ...others] = await Promise.all(LOCALES.map((locale) => getGetStarted(locale)));
    for (const other of others) {
      expect(other.install.length).toBe(first?.install.length);
      expect(other.questionsLead).not.toBe(first?.questionsLead);
    }
  });
});
