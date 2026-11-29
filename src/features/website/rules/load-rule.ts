import { notFound } from '@tanstack/react-router';
import { getRule, resolveRuleSlug } from '@/content/guide';
import { loadEntry } from '@/features/website/guide-entry/load-entry';
import type { Locale } from '@/shared/lib/i18n/languages';

/**
 * The loader of one rule file, /rules/<group>/<name>/ or /rules/<group>/<variant>/<name>/: the URL's segments
 * joined with '/' are the rule's slug ("website/performance", "dashboard/next/routing"). A segment that holds an
 * escaped slash would name the rule from the wrong address, so it is a 404 like a slug the kit does not have.
 */
export function loadRule(locale: Locale, segments: readonly string[]) {
  if (segments.some((segment) => segment.includes('/'))) {
    throw notFound();
  }
  return loadEntry('rules', segments.join('/'), locale, resolveRuleSlug, getRule);
}
