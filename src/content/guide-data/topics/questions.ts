// The prose of /questions in one language: the questions people ask before they start, the fair questions, and
// what to do when something does not work. Loaded on demand by src/content/topics/questions.ts.
import type { Locale } from '@/shared/lib/i18n/languages';
import { REPO_URL } from '../../kit/plugin';
import { beginnerQuestions, problems } from '../../text/guide/problems';
import { content } from '../../text/index';
import { pick } from '../lookups';

export interface QuestionAnswer {
  question: string;
  answer: string;
}

export interface QuestionsTopic {
  before: QuestionAnswer[];
  fair: { title: string; items: QuestionAnswer[] };
  problems: QuestionAnswer[];
  /** Where a problem is reported. */
  issuesUrl: string;
}

export function buildQuestions(locale: Locale): QuestionsTopic {
  const { answers } = content[locale];
  return {
    before: beginnerQuestions.map(([question, answer]) => ({
      question: pick(question, locale),
      answer: pick(answer, locale),
    })),
    fair: {
      title: answers.title,
      items: answers.items.map(([question, answer]) => ({ question, answer })),
    },
    problems: problems.map(([problem, fix]) => ({
      question: pick(problem, locale),
      answer: pick(fix, locale),
    })),
    issuesUrl: `${REPO_URL}/issues`,
  };
}
