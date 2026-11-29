import type { Locale } from '@/shared/lib/i18n/languages';
import type { GetStartedTopic } from '../guide-data/topics/get-started';

/** The words of /get-started in the page language. Its words load on demand, so they stay out of the entry script. */
export async function getGetStarted(locale: Locale): Promise<GetStartedTopic> {
  const { buildGetStarted } = await import('../guide-data/topics/get-started');
  return buildGetStarted(locale);
}
