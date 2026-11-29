import { describe, expect, it } from 'vitest';
import { localizedPath } from '@/shared/lib/seo/site';
import { canonicalRedirectIfExists, type CanonicalSite } from '@/shared/server/canonical-redirect';
import { routerPublicPath, routerSpelling, toInternalPath, toPublicPath } from './address';
import { ADDRESS, DEFAULT_LOCALE, LOCALES, type AddressStyle } from './languages';

// The foundation's default style, written out: what a new site starts with. The tests pass it explicitly, so
// they hold whatever this site sets in ADDRESS.
const PREFIXED: AddressStyle = { prefixDefault: true, trailingSlash: false };
const NO_PREFIX: AddressStyle = { prefixDefault: false, trailingSlash: false };
const SLASH: AddressStyle = { prefixDefault: true, trailingSlash: true };
const BOTH: AddressStyle = { prefixDefault: false, trailingSlash: true };
const OTHER = LOCALES.find((locale) => locale !== DEFAULT_LOCALE) ?? DEFAULT_LOCALE;
const D = DEFAULT_LOCALE;

describe('address scheme', () => {
  it('a new site keeps every language prefixed and no trailing slash', () => {
    for (const locale of LOCALES) {
      for (const path of [`/${locale}`, `/${locale}/about`]) {
        expect(toPublicPath(path, PREFIXED)).toBe(path);
        expect(toInternalPath(path, PREFIXED)).toBe(path);
      }
      expect(localizedPath(locale, '', PREFIXED)).toBe(`/${locale}`);
      expect(localizedPath(locale, '/about', PREFIXED)).toBe(`/${locale}/about`);
    }
    expect(toInternalPath('/', PREFIXED)).toBe('/');
  });

  it('without a default prefix, the default language lives at the root and the others keep theirs', () => {
    expect(toPublicPath(`/${D}`, NO_PREFIX)).toBe('/');
    expect(toPublicPath(`/${D}/about`, NO_PREFIX)).toBe('/about');
    expect(toPublicPath(`/${OTHER}/about`, NO_PREFIX)).toBe(
      OTHER === D ? '/about' : `/${OTHER}/about`,
    );
    expect(toInternalPath('/', NO_PREFIX)).toBe(`/${D}`);
    expect(toInternalPath('/about', NO_PREFIX)).toBe(`/${D}/about`);
    expect(toInternalPath(`/${OTHER}/about`, NO_PREFIX)).toBe(`/${OTHER}/about`);
    expect(localizedPath(D, '', NO_PREFIX)).toBe('/');
  });

  it('with trailing slashes every page path ends with one, and the internal form has none', () => {
    expect(toPublicPath(`/${D}/about`, SLASH)).toBe(`/${D}/about/`);
    expect(toInternalPath(`/${D}/about/`, SLASH)).toBe(`/${D}/about`);
    expect(toPublicPath(`/${D}`, BOTH)).toBe('/');
    expect(toPublicPath(`/${D}/about`, BOTH)).toBe('/about/');
    expect(localizedPath(D, '/news/x', BOTH)).toBe('/news/x/');
  });

  it('files, assets and server functions are never rewritten', () => {
    for (const path of [
      '/robots.txt',
      '/sitemap.xml',
      '/assets/a.js',
      '/_serverFn/x',
      '/share/og.png',
    ]) {
      expect(toPublicPath(path, BOTH)).toBe(path);
      expect(toInternalPath(path, BOTH)).toBe(path);
    }
  });

  it('public and internal round-trip in every style', () => {
    for (const style of [PREFIXED, NO_PREFIX, SLASH, BOTH, ADDRESS]) {
      for (const locale of LOCALES) {
        for (const internal of [`/${locale}`, `/${locale}/about`, `/${locale}/news/x`]) {
          expect(toInternalPath(toPublicPath(internal, style), style)).toBe(internal);
        }
      }
    }
  });
});

describe('the server redirect follows the address scheme', () => {
  const site: CanonicalSite = {
    staticSegments: new Set(['about']),
    pagePaths: new Set(['', '/about']),
    slugRoutes: {},
  };
  const go = (path: string, style: AddressStyle) =>
    canonicalRedirectIfExists(new URL(`https://example.test${path}`), 'GET', site, style);

  it('without a default prefix, a prefixed default URL is moved to the root form', async () => {
    expect(await go(`/${D}/about`, NO_PREFIX)).toBe('/about');
    expect(await go(`/${D}`, NO_PREFIX)).toBe('/');
    expect(await go('/About', NO_PREFIX)).toBe('/about');
    expect(await go('/about', NO_PREFIX)).toBeUndefined();
    expect(await go('/', NO_PREFIX)).toBeUndefined();
    expect(await go('/nothing', NO_PREFIX)).toBeUndefined();
  });

  it('with trailing slashes, a URL without one is moved, and one with it stays', async () => {
    expect(await go(`/${D}/about`, SLASH)).toBe(`/${D}/about/`);
    expect(await go(`/${D}/about/`, SLASH)).toBeUndefined();
    expect(await go(`/${D}/ABOUT//`, SLASH)).toBe(`/${D}/about/`);
  });
});

describe('the router never redirects on its own', () => {
  // The router (on the server) answers 307 when its output rewrite of the matched path differs from the URL that
  // was asked. A URL that names nothing must get its 404 directly, so the asked URL is written back as asked.
  it('writes the asked URL back unchanged, in every style, whatever its spelling', () => {
    for (const style of [PREFIXED, NO_PREFIX, SLASH, BOTH, ADDRESS]) {
      for (const asked of [
        '/zz',
        '/zz/',
        '/zz/docs',
        `/${OTHER}/nope`,
        `/${OTHER}/nope/`,
        `/${D}/Nothing`,
        `/${D}/nothing/`,
        `/${D.toUpperCase()}/docs/extra`,
      ]) {
        expect(routerPublicPath(toInternalPath(asked, style), asked, style), asked).toBe(asked);
      }
    }
  });

  it('the asked URL is spelled as the router sees it: escapes in uppercase, other letters encoded', () => {
    expect(routerSpelling(`/${OTHER}/news/%d9%85%d9%82`)).toBe(`/${OTHER}/news/%D9%85%D9%82`);
    expect(routerSpelling(`/${OTHER}/news/مق/`)).toBe(`/${OTHER}/news/%D9%85%D9%82/`);
    expect(routerSpelling('/a%2fb%25c%5Cd')).toBe('/a%2fb%25c%5Cd');
    expect(routerSpelling('/a%zz%41')).toBe('/a%zzA');
    for (const style of [PREFIXED, NO_PREFIX, SLASH, BOTH, ADDRESS]) {
      const asked = routerSpelling(`/${OTHER}/news/%d9%85%d9%82`);
      const internal = toInternalPath(routerSpelling(`/${OTHER}/news/%D9%85%D9%82`), style);
      expect(routerPublicPath(internal, asked, style)).toBe(asked);
    }
  });

  it('writes every other path, and every path in the browser, in the public form', () => {
    for (const style of [PREFIXED, NO_PREFIX, SLASH, BOTH, ADDRESS]) {
      for (const internal of [`/${D}`, `/${D}/about`, `/${OTHER}/about`]) {
        expect(routerPublicPath(internal, '/zz', style)).toBe(toPublicPath(internal, style));
        expect(routerPublicPath(internal, undefined, style)).toBe(toPublicPath(internal, style));
      }
    }
  });
});
