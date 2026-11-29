import { getGuideFrame } from '@/content/guide';
import { getLicence } from '@/content/topics/licence';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /licence: the guide frame and the page's sections, in the page language. */
export async function loadLicencePage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'licence' }, locale),
    getLicence(locale),
  ]);
  return { frame, topic };
}
