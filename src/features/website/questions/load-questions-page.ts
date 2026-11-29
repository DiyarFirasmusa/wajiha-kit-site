import { getGuideFrame } from '@/content/guide';
import { getQuestions } from '@/content/topics/questions';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /questions: the guide frame and the page's words, in the page language. */
export async function loadQuestionsPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'questions' }, locale),
    getQuestions(locale),
  ]);
  return { frame, topic };
}
