import { notFound } from '@tanstack/react-router';
import { getGuideFrame } from '@/content/guide';
import type { GuideFrameData, GuideKind } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';

/**
 * The loader of one guide entry (a skill, a specialist, a rule file, a check): its frame and its page, in the page
 * language. A slug the kit does not have is a real 404; a slug in another case was already redirected to the stored
 * spelling by the server (canonical-site.ts), so only the exact spelling is served here.
 */
export async function loadEntry<Entry>(
  kind: GuideKind,
  slug: string,
  locale: Locale,
  resolve: (slug: string) => Promise<string | undefined>,
  get: (slug: string, locale: Locale) => Promise<Entry | undefined>,
): Promise<{ slug: string; frame: GuideFrameData; entry: Entry }> {
  if ((await resolve(slug)) !== slug) {
    throw notFound();
  }
  const [frame, entry] = await Promise.all([
    getGuideFrame({ kind, slug }, locale),
    get(slug, locale),
  ]);
  if (entry === undefined) {
    throw notFound();
  }
  return { slug, frame, entry };
}
