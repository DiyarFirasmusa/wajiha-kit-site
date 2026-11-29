import { getGuideFrame } from '@/content/guide';
import { getRefactor } from '@/content/topics/refactor';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /refactor: the guide frame and the refactor steps, in the page language. */
export async function loadRefactorPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'refactor' }, locale),
    getRefactor(locale),
  ]);
  return { frame, topic };
}
