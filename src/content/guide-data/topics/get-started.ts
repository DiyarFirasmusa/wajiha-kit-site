// The prose of /get-started in one language: what you need, the install message, the setup's questions, what
// happens next, and how to update, share or remove the kit. Loaded on demand by src/content/topics/get-started.ts.
import type { Locale } from '@/shared/lib/i18n/languages';
import {
  after,
  build,
  installFlow,
  limits,
  maintenance,
  needs,
  questions,
  questionsLead,
  summary,
} from '../../text/guide/start';
import { pick } from '../lookups';

export interface GetStartedTopic {
  needs: { name: string; why: string; link: { href: string; label: string } | undefined }[];
  /** The install steps. `copy` is what the step asks you to send: a message in words, or one command. */
  install: { title: string; text: string; copy: { text: string; message: boolean } | undefined }[];
  questionsLead: string;
  questions: { question: string; answers: string[] }[];
  summary: { title: string; text: string };
  build: string;
  after: string[];
  limits: string[];
  maintenance: { title: string; text: string; command: string }[];
}

export function buildGetStarted(locale: Locale): GetStartedTopic {
  return {
    needs: needs.map(({ name, why, link, linkLabel }) => ({
      name: pick(name, locale),
      why: pick(why, locale),
      link:
        link === undefined || linkLabel === undefined
          ? undefined
          : { href: link, label: pick(linkLabel, locale) },
    })),
    install: installFlow.map(({ title, text, copy }) => ({
      title: pick(title, locale),
      text: pick(text, locale),
      copy:
        copy === undefined
          ? undefined
          : typeof copy === 'string'
            ? { text: copy, message: false }
            : { text: pick(copy, locale), message: true },
    })),
    questionsLead: pick(questionsLead, locale),
    questions: questions.map(({ question, answers }) => ({
      question: pick(question, locale),
      answers: answers.map((answer) => pick(answer, locale)),
    })),
    summary: { title: pick(summary.title, locale), text: pick(summary.text, locale) },
    build: pick(build.text, locale),
    after: after.map((step) => pick(step, locale)),
    limits: limits.map((item) => pick(item, locale)),
    maintenance: maintenance.map(({ title, text, command }) => ({
      title: pick(title, locale),
      text: pick(text, locale),
      command,
    })),
  };
}
