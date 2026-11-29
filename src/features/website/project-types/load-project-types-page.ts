import { getGuideFrame } from '@/content/guide';
import { getProjectTypes } from '@/content/topics/project-types';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /project-types: the guide frame and the page's words, in the page language. */
export async function loadProjectTypesPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'project-types' }, locale),
    getProjectTypes(locale),
  ]);
  return { frame, topic };
}
