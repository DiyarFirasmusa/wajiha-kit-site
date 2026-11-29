import { getGuideFrame } from '@/content/guide';
import { getGetStarted } from '@/content/topics/get-started';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /get-started: the guide frame and the page's words, in the page language. */
export async function loadGetStartedPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'get-started' }, locale),
    getGetStarted(locale),
  ]);
  return { frame, topic };
}
