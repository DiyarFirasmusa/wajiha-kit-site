import { describe, expect, it } from 'vitest';
import { canonicalRedirectIfExists, type CanonicalSite } from './canonical-redirect';

// A fake site with the real site's address scheme: English at "/docs/", Arabic at "/ar/docs/", every page ending in
// a slash (as on the Astro site), and no slug routes.
const SITE: CanonicalSite = {
  staticSegments: new Set(['docs', 'skills', 'review']),
  pagePaths: new Set(['/docs', '/skills/review']),
  slugRoutes: {},
};

const go = (path: string, method = 'GET') =>
  canonicalRedirectIfExists(new URL(`https://example.test${path}`), method, SITE);

describe('canonicalRedirectIfExists: redirects only to a page that exists', () => {
  it('adds the one trailing slash and fixes the case of a real page in one hop, keeping the query', async () => {
    expect(await go('/docs')).toBe('/docs/');
    expect(await go('/Docs')).toBe('/docs/');
    expect(await go('/ar/docs')).toBe('/ar/docs/');
    expect(await go('/AR/Skills/Review?x=1')).toBe('/ar/skills/review/?x=1');
    expect(await go('/ar//docs//')).toBe('/ar/docs/');
    expect(await go('/ar')).toBe('/ar/');
  });

  it('leaves a page that is already canonical, and the root, alone', async () => {
    for (const path of ['/', '/docs/', '/ar/', '/ar/docs/', '/skills/review/']) {
      expect(await go(path), path).toBeUndefined();
    }
  });

  it('never redirects to a URL that would answer 404: it says nothing and the router answers 404', async () => {
    for (const path of ['/nothing', '/ar/Nothing/', '/docs/extra', '/zz/docs', '/skills/none']) {
      expect(await go(path), path).toBeUndefined();
    }
  });

  it('only redirects GET and HEAD, and leaves assets, files and server functions alone', async () => {
    expect(await go('/Docs', 'HEAD')).toBe('/docs/');
    expect(await go('/Docs', 'POST')).toBeUndefined();
    expect(await go('/assets/Styles-AbC123.css')).toBeUndefined();
    expect(await go('/_serverFn/AbCdEf')).toBeUndefined();
    expect(await go('/Favicon.SVG')).toBeUndefined();
  });

  it('never answers with a protocol-relative Location (another host)', async () => {
    for (const path of ['//evil.example/', '///Evil/x', '/.//evil.example/']) {
      const target = await go(path);
      expect(target === undefined || !target.startsWith('//'), `${path} -> ${target}`).toBe(true);
    }
  });
});
