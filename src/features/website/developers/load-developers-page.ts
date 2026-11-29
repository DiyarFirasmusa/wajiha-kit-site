import { getGuideFrame } from '@/content/guide';
import { getDevelopers } from '@/content/topics/developers';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /developers: the guide frame and the page's words, in the page language. */
export async function loadDevelopersPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'developers' }, locale),
    getDevelopers(locale),
  ]);
  return { frame, topic };
}
