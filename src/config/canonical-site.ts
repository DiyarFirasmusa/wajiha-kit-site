// What the server needs to know about the site's URLs to redirect to the one spelling of a page that exists
// (src/shared/server/canonical-redirect.ts): every guide page's path, without its language and trailing slash.
import type { CanonicalSite } from '@/shared/server/canonical-redirect';
import { allRoutes, routePath } from '@/site/lib/routes';

const paths = allRoutes()
  .map((route) => routePath(route).replace(/\/$/, ''))
  .filter((path) => path !== '');

export const CANONICAL_SITE: CanonicalSite = {
  staticSegments: new Set(paths.flatMap((path) => path.split('/'))),
  pagePaths: new Set(paths.map((path) => `/${path}`)),
  slugRoutes: {},
};
