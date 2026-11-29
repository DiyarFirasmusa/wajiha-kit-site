// Site-wide facts in one place. Names are per language; everything else is language-free.
import type { Locale } from '@/shared/lib/i18n/languages';

export const SITE = {
  names: { en: 'Wajiha Kit', ar: 'واجهة' } satisfies Record<Locale, string>,
  /** The plugin's own repository: the install address and the only outside link the site names. */
  repository: 'https://github.com/DiyarFirasmusa/wajiha-kit',
  /** The one person the site credits, with his GitHub page (no other contact). */
  author: { name: 'Diyar Firas', url: 'https://github.com/DiyarFirasmusa' },
  /** The year in the footer's copyright line: a fixed year, so the server and the browser print the same text. */
  copyrightYear: 2026,
  /** Share image: 1200x630 PNG in /public/share. Chat apps do not read SVG. */
  ogImage: { path: '/share/og.png', width: 1200, height: 630 },
  /** Browser toolbar colour per scheme: --primary (light) and --bg (dark) in tokens.css; site.config.test.ts checks it. */
  themeColor: { light: '#9a4424', dark: '#050607' },
} as const;

export function siteName(locale: Locale): string {
  return SITE.names[locale];
}
