import type { Locale } from '@/shared/lib/i18n/languages';

/**
 * Font files to preload per language (the `@font-face` rules come from the font packages, imported in
 * src/site/styles/entry-site.css). None: measured on a slow phone (4x CPU, 1.6 Mbit/s), preloading the four faces
 * pushed the first paint from 1.5 s to 2.7 s, because they compete with the page itself; the faces swap in instead.
 */
export const PRELOAD_FONTS: Record<Locale, readonly string[]> = {
  ar: [],
  en: [],
};
