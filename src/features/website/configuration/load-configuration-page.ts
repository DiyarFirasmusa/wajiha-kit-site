import { getGuideFrame } from '@/content/guide';
import { getConfiguration } from '@/content/topics/configuration';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The loader of /configuration: the guide frame and the page's words, in the page language. */
export async function loadConfigurationPage(locale: Locale) {
  const [frame, topic] = await Promise.all([
    getGuideFrame({ kind: 'page', id: 'configuration' }, locale),
    getConfiguration(locale),
  ]);
  return { frame, topic };
}
