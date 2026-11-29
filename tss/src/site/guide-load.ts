// What the two guide routes share (src/routes/$.tsx for English, src/routes/$locale/$.tsx for Arabic) before the page
// is drawn: the loader and the head. Kept small on purpose: the route files and what they import outright end up in
// the bundle every page loads, so the page's data comes through a dynamic import (guide-data.ts).
import type { Locale } from './content/types.ts';
import type { GuideData } from './guide-data.ts';
import { pageHead } from './head.ts';
import docsCss from './styles/entry-docs.css?url';

export type { GuideData };

/** The guide page at `path` (under its language), or a 404. */
export async function loadGuide(locale: Locale, path: string): Promise<GuideData> {
  const { loadGuideData } = await import('./guide-data.ts');
  return loadGuideData(locale, path);
}

/** The head of a guide page: its title and description, the share card, the trail for search engines, its styles. */
export function guideHead(locale: Locale, data: GuideData | undefined) {
  if (!data) {
    return {};
  }
  const head = pageHead(locale, data.route, data.title, data.description);
  const site =
    (import.meta.env['VITE_SITE_URL'] as string | undefined) || 'https://www.wajihakit.com';
  const trail = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: data.crumbs.map(({ name, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: new URL(href, site).href,
    })),
  };
  return {
    ...head,
    links: [{ rel: 'stylesheet', href: docsCss }, ...head.links],
    scripts: [
      ...head.scripts,
      { type: 'application/ld+json', children: JSON.stringify(trail).replace(/</g, '\u003c') },
    ],
  };
}
