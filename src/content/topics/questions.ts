import type { Locale } from '@/shared/lib/i18n/languages';
import type { JsonLd } from '@/shared/lib/seo/jsonld';
import type { QuestionsTopic } from '../guide-data/topics/questions';

export type { QuestionAnswer, QuestionsTopic } from '../guide-data/topics/questions';

/** The words of /questions in the page language. Its words load on demand, so they stay out of the entry script. */
export async function getQuestions(locale: Locale): Promise<QuestionsTopic> {
  const { buildQuestions } = await import('../guide-data/topics/questions');
  return buildQuestions(locale);
}

/**
 * The marks that keep Latin words in order inside Arabic (U+200E, U+200F, U+2066 to U+2069): search engines get the
 * plain text. Built from char codes so no invisible character lives in this source file.
 */
const ISOLATES = new RegExp(
  `[${String.fromCharCode(0x200e, 0x200f, 0x2066)}-${String.fromCharCode(0x2069)}]`,
  'g',
);

const clean = (text: string): string => text.replace(ISOLATES, '');

/** Every question of the page as schema.org FAQPage data, for the page's head. */
export function faqPage(topic: QuestionsTopic): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [...topic.before, ...topic.fair.items, ...topic.problems].map(
      ({ question, answer }) => ({
        '@type': 'Question',
        name: clean(question),
        acceptedAnswer: { '@type': 'Answer', text: clean(answer) },
      }),
    ),
  };
}
