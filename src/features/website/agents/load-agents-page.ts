import { getGuideFrame, listAgents } from '@/content/guide';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /agents: the guide frame and every specialist, in the page language. */
export async function loadAgentsPage(locale: Locale) {
  const [frame, listing] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'agents' }, locale),
    listAgents(locale),
  ]);
  return { frame, listing };
}
