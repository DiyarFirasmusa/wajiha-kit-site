import type { Locale } from '@/shared/lib/i18n/languages';
import type { GuideTopic } from '../guide-data/topics/guide';

/** The words of /guide (What is it?) in the page language. Its words load on demand, so they stay out of the entry script. */
export async function getGuideBasics(locale: Locale): Promise<GuideTopic> {
  const { buildGuide } = await import('../guide-data/topics/guide');
  return buildGuide(locale);
}
