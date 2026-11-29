import { getGuideFrame, listSkills } from '@/content/guide';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /skills: the guide frame and every skill by group, in the page language. */
export async function loadSkillsPage(locale: Locale) {
  const [frame, listing] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'skills' }, locale),
    listSkills(locale),
  ]);
  return { frame, listing };
}
