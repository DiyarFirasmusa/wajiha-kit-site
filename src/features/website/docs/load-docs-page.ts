import { getDocsHub, getGuideFrame } from '@/content/guide';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /docs: the guide frame and the hub's cards, in the page language. */
export async function loadDocsPage(locale: Locale) {
  const [frame, hub] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'docs' }, locale),
    getDocsHub(locale),
  ]);
  return { frame, hub };
}
