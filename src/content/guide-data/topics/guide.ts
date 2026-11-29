// The prose of /guide (What is it?) in one language: the problem, the answer, the five steps, what you get, what to
// expect, and when it fits. Loaded on demand by src/content/topics/guide.ts.
import type { Locale } from '@/shared/lib/i18n/languages';
import { basics } from '../../text/guide/basics';
import { content } from '../../text/index';
import { pick } from '../lookups';

interface TitledText {
  title: string;
  text: string;
}

export interface GuideTopic {
  problem: TitledText;
  answer: TitledText;
  youDo: { title: string; lead: string; steps: TitledText[] };
  youGet: { title: string; lead: string; items: string[] };
  expect: TitledText;
  fit: { title: string; items: string[] };
}

export function buildGuide(locale: Locale): GuideTopic {
  const { fit } = content[locale].why;
  return {
    problem: { title: pick(basics.problem, locale), text: pick(basics.problemText, locale) },
    answer: { title: pick(basics.answer, locale), text: pick(basics.answerText, locale) },
    youDo: {
      title: pick(basics.youDo, locale),
      lead: pick(basics.youDoLead, locale),
      steps: basics.steps.map(({ title, text }) => ({
        title: pick(title, locale),
        text: pick(text, locale),
      })),
    },
    youGet: {
      title: pick(basics.youGet, locale),
      lead: pick(basics.youGetLead, locale),
      items: basics.gets.map((item) => pick(item, locale)),
    },
    expect: { title: pick(basics.expect, locale), text: pick(basics.expectText, locale) },
    fit: { title: fit.title, items: [...fit.items] },
  };
}
