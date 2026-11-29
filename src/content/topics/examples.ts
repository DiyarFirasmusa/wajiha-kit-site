import type { Locale } from '@/shared/lib/i18n/languages';
import type { ExamplesTopic } from '../guide-data/topics/examples';

/** The words of /examples (What can I say?) in the page language. Its words load on demand, so they stay out of the entry script. */
export async function getExamples(locale: Locale): Promise<ExamplesTopic> {
  const { buildExamples } = await import('../guide-data/topics/examples');
  return buildExamples(locale);
}
