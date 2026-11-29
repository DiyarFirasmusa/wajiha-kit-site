import { getGuideFrame, listRules } from '@/content/guide';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /rules: the guide frame and every rule file by group, in the page language. */
export async function loadRulesPage(locale: Locale) {
  const [frame, listing] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'rules' }, locale),
    listRules(locale),
  ]);
  return { frame, listing };
}
