import { content } from './content/index.ts';
import type { Locale } from './content/types.ts';
import { asset, routeUrl } from './lib/links.ts';
import { REPO_URL, version } from './lib/plugin.ts';
import type { Route } from './lib/routes.ts';

// The live site's address: canonical links, hreflang and the share image use it (VITE_SITE_URL overrides it).
const SITE =
  (import.meta.env['VITE_SITE_URL'] as string | undefined) || 'https://www.wajihakit.com';
const absolute = (path: string) => new URL(path, SITE).href;

const SECTION = { skill: 'skills', agent: 'agents', rule: 'rules', hook: 'checks' } as const;

/** The <head> of a page, as the Astro layout wrote it: title, description, canonical and hreflang, share card, JSON-LD. */
export function pageHead(locale: Locale, route: Route, title: string, description: string) {
  const copy = content[locale];
  const url = absolute(routeUrl(locale, route));
  const lang = locale === 'ar' ? '-ar' : '';
  const share =
    route.kind === 'home'
      ? `og${lang}.jpg`
      : `og/${route.kind === 'page' ? route.id : SECTION[route.kind]}${lang}.jpg`;
  const image = absolute(asset(share));
  const product = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Wajiha Kit',
        alternateName: 'واجهة',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'macOS, Linux, Windows',
        softwareVersion: version,
        description: copy.meta.description,
        inLanguage: locale,
        url,
        sameAs: REPO_URL,
        downloadUrl: REPO_URL,
        isAccessibleForFree: true,
        author: {
          '@type': 'Person',
          name: 'Diyar Firas',
          url: 'https://github.com/DiyarFirasmusa',
        },
      },
      {
        '@type': 'WebSite',
        name: 'Wajiha Kit',
        alternateName: ['واجهة', 'Wajiha'],
        url: absolute('/'),
        inLanguage: ['en', 'ar'],
      },
    ],
  };
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { name: 'theme-color', content: '#050607' },
      { property: 'og:type', content: route.kind === 'home' ? 'website' : 'article' },
      { property: 'og:site_name', content: 'Wajiha Kit' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:alt', content: route.kind === 'home' ? copy.meta.title : title },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:locale', content: locale === 'ar' ? 'ar_IQ' : 'en_US' },
      { property: 'og:locale:alternate', content: locale === 'ar' ? 'en_US' : 'ar_IQ' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
    links: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hrefLang: 'en', href: absolute(routeUrl('en', route)) },
      { rel: 'alternate', hrefLang: 'ar', href: absolute(routeUrl('ar', route)) },
      { rel: 'alternate', hrefLang: 'x-default', href: absolute(routeUrl('en', route)) },
      { rel: 'sitemap', href: asset('sitemap.xml') },
    ],
    scripts:
      route.kind === 'home'
        ? [
            {
              type: 'application/ld+json',
              children: JSON.stringify(product).replace(/</g, '\\u003c'),
            },
          ]
        : [],
  };
}
