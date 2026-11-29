import { getGuideFrame, listChecks } from '@/content/guide';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /checks: the guide frame and the moments of a session, what the checks refuse and the demo's real verdicts, in the page language. */
export async function loadChecksPage(locale: Locale) {
  const [frame, listing] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'checks' }, locale),
    listChecks(locale),
  ]);
  return { frame, listing };
}
