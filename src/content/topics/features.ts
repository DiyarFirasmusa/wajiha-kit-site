import type { Locale } from '@/shared/lib/i18n/languages';
import type { FeaturesTopic } from '../guide-data/topics/features';

/** The words of /features (Everything it does) in the page language. Its words load on demand, so they stay out of the entry script. */
export async function getFeatures(locale: Locale): Promise<FeaturesTopic> {
  const { buildFeatures } = await import('../guide-data/topics/features');
  return buildFeatures(locale);
}
