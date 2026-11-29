import type { Locale } from '@/shared/lib/i18n/languages';
import type { ConfigurationTopic } from '../guide-data/topics/configuration';

/** The words of /configuration (Settings) in the page language. Its words load on demand, so they stay out of the entry script. */
export async function getConfiguration(locale: Locale): Promise<ConfigurationTopic> {
  const { buildConfiguration } = await import('../guide-data/topics/configuration');
  return buildConfiguration(locale);
}
