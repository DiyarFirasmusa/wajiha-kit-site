import { getGuideFrame } from '@/content/guide';
import { getModes } from '@/content/topics/modes';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /modes: the guide frame and the modes, in the page language. */
export async function loadModesPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'modes' }, locale),
    getModes(locale),
  ]);
  return { frame, topic };
}
