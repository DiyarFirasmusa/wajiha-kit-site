import { getGuideFrame } from '@/content/guide';
import { getGuideBasics } from '@/content/topics/guide';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /guide: the guide frame and the page's words, in the page language. */
export async function loadGuidePage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'guide' }, locale),
    getGuideBasics(locale),
  ]);
  return { frame, topic };
}
