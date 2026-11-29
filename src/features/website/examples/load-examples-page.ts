import { getGuideFrame, getJourney } from '@/content/guide';
import { getExamples } from '@/content/topics/examples';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /examples: the guide frame, the page's words and the whole example's steps, in the page language. */
export async function loadExamplesPage(locale: Locale) {
  const [frame, topic, journey] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'examples' }, locale),
    getExamples(locale),
    getJourney(locale),
  ]);
  return { frame, topic, journey };
}
