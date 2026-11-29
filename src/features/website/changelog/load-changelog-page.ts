import { getGuideFrame } from '@/content/guide';
import { getChangelog } from '@/content/topics/changelog';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /changelog: the guide frame in the page language and the kit's changelog (English). */
export async function loadChangelogPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'changelog' }, locale),
    getChangelog(),
  ]);
  return { frame, topic };
}
