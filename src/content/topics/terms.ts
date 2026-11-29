// The words of /terms (the shape is the legal pages' one, in ./licence).
import type { Locale } from '@/shared/lib/i18n/languages';
import type { LegalTopic } from './licence';

export async function getTerms(locale: Locale): Promise<LegalTopic> {
  const { buildLegal } = await import('../guide-data/topics/licence');
  return buildLegal('terms', locale);
}
