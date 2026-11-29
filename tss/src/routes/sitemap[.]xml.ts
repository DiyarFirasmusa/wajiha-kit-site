import { createFileRoute } from '@tanstack/react-router';
import { publicEnv } from '@/shared/env/public-env';
import { routeUrl } from '@/site/lib/links';
import { allRoutes, LOCALES } from '@/site/lib/routes';

// Every page in both languages, as the Astro site's sitemap.xml listed them.
export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const urls = LOCALES.flatMap((locale) =>
          allRoutes().map(
            (route) =>
              `<url><loc>${new URL(routeUrl(locale, route), publicEnv.VITE_SITE_URL).href}</loc></url>`,
          ),
        );
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
          {
            headers: {
              'Content-Type': 'application/xml; charset=utf-8',
              'Cache-Control': 'public, max-age=0, s-maxage=3600',
            },
          },
        );
      },
    },
  },
});
