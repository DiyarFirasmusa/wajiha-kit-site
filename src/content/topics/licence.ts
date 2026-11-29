// The words of the three legal pages (/licence, /privacy, /terms), from src/content/text/guide/legal.ts, in the
// page language. They share one shape; each page has its own getter.
import type { Locale } from '@/shared/lib/i18n/languages';
import type { GuideTarget } from '../guide-types';

/** A link out of a legal section: to another site (or the repository), or to a page of this guide. */
export type LegalLink = { label: string; href: string } | { label: string; target: GuideTarget };

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  /** Lines in English that stay left to right, such as a copyright notice. */
  credits: readonly string[];
  links: LegalLink[];
}

export interface LegalTopic {
  /** "Last updated: ...". */
  updated: string;
  sections: LegalSection[];
}

export async function getLicence(locale: Locale): Promise<LegalTopic> {
  const { buildLegal } = await import('../guide-data/topics/licence');
  return buildLegal('licence', locale);
}
