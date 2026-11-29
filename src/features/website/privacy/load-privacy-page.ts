import { getGuideFrame } from '@/content/guide';
import { getPrivacy } from '@/content/topics/privacy';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /privacy: the guide frame and the page's sections, in the page language. */
export async function loadPrivacyPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'privacy' }, locale),
    getPrivacy(locale),
  ]);
  return { frame, topic };
}
