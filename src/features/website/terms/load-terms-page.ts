import { getGuideFrame } from '@/content/guide';
import { getTerms } from '@/content/topics/terms';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /terms: the guide frame and the page's sections, in the page language. */
export async function loadTermsPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'terms' }, locale),
    getTerms(locale),
  ]);
  return { frame, topic };
}
