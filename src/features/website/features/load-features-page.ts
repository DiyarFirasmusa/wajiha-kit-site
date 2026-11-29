import { getGuideFrame } from '@/content/guide';
import { getFeatures } from '@/content/topics/features';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /features: the guide frame and the page's words, in the page language. */
export async function loadFeaturesPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'features' }, locale),
    getFeatures(locale),
  ]);
  return { frame, topic };
}
