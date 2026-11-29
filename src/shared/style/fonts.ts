import familjenLatinFont from '@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2?url';
import plexArabicFont from '@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-arabic-400-normal.woff2?url';
import type { Locale } from '@/shared/lib/i18n/languages';

/**
 * Font files to preload per language (the `@font-face` rules come from the font packages, imported in
 * styles.css). English pages paint Familjen Grotesk; Arabic pages paint IBM Plex Sans Arabic plus Familjen for
 * the Latin words and digits inside them. At most two files per page (.claude/rules performance budget). The type
 * is a record over `Locale`, so a new language in LOCALES fails the typecheck here until it says what it preloads.
 */
export const PRELOAD_FONTS: Record<Locale, readonly string[]> = {
  en: [familjenLatinFont],
  ar: [plexArabicFont, familjenLatinFont],
};
