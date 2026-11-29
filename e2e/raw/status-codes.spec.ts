import { expect, test } from '@playwright/test';
import { ADDRESS, DEFAULT_LOCALE, otherLocales } from '../../src/shared/lib/i18n/languages';
import { ENTRY, toPublicPath as pub, wrongSlash } from '../fixtures/app';
import { metaContent, tags, titles } from '../fixtures/html';

/** A language that is not the default: the browser and cookie tests must move "/" away from the default. */
const OTHER = otherLocales(DEFAULT_LOCALE)[0] ?? DEFAULT_LOCALE;
const D = DEFAULT_LOCALE;
const SLUG = ENTRY.slug;

// Paths are written in the internal form (/<language>/...) and requested or expected in the site's public form
// (ADDRESS), so the spec holds for every address style. A "wrong" spelling is one that is never canonical in
// any style: another case, or the trailing slash the other way round (wrongSlash).

// A missing thing is a real 404, a moved thing is a 301, and "/" is either a temporary redirect (every language
// has a prefix) or the default language's home (no default prefix).
test.describe('redirects', () => {
  test('"/" goes to the default language, and keeps the query', async ({ request }) => {
    const response = await request.get('/?utm_source=x', { maxRedirects: 0 });
    if (ADDRESS.prefixDefault) {
      expect(response.status()).toBe(302);
      expect(response.headers()['location']).toBe(`${pub(`/${D}`)}?utm_source=x`);
      expect(response.headers()['vary']).toContain('Accept-Language');
    } else {
      expect(response.status()).toBe(200);
      expect(tags(await response.text(), 'html')[0]?.['lang']).toBe(D);
    }
  });

  test('"/" follows the browser language', async ({ request }) => {
    const response = await request.get('/', {
      maxRedirects: 0,
      headers: { 'accept-language': `${OTHER};q=0.9` },
    });
    if (ADDRESS.prefixDefault) {
      expect(response.headers()['location']).toBe(pub(`/${OTHER}`));
    } else {
      // "/" is the default language's own page: the browser language does not move it.
      expect(response.status()).toBe(200);
      expect(tags(await response.text(), 'html')[0]?.['lang']).toBe(D);
    }
  });

  test('"/" prefers the saved language cookie', async ({ request }) => {
    const response = await request.get('/', {
      maxRedirects: 0,
      headers: { cookie: `lang=${OTHER}`, 'accept-language': D },
    });
    if (ADDRESS.prefixDefault) {
      expect(response.headers()['location']).toBe(pub(`/${OTHER}`));
    } else {
      // "/" is the default language's own page: a saved choice does not move it either.
      expect(response.status()).toBe(200);
      expect(tags(await response.text(), 'html')[0]?.['lang']).toBe(D);
    }
  });

  test('uppercase and trailing slashes get a permanent redirect to the one spelling', async ({
    request,
  }) => {
    for (const [from, to, query = ''] of [
      [`/${OTHER.toUpperCase()}/Docs`, `/${OTHER}/docs`],
      [`/${D.toUpperCase()}/`, `/${D}`],
      [wrongSlash(pub(`/${OTHER}`)), `/${OTHER}`],
      [`/${D.toUpperCase()}/SKILLS/`, `/${D}/skills`],
      [wrongSlash(pub(`/${D}/skills`)), `/${D}/skills`],
      [`/${D}/Skills/${SLUG}/`, `/${D}/skills/${SLUG}`],
      [`${wrongSlash(pub(`/${D}/skills`))}?page=2`, `/${D}/skills`, '?page=2'],
      [`/${OTHER.toUpperCase()}//Docs//`, `/${OTHER}/docs`],
      // A slug in another case goes to the stored spelling, in one hop, because that page exists.
      [pub(`/${D}/skills/${SLUG.toUpperCase()}`), `/${D}/skills/${SLUG}`],
      [`/${D.toUpperCase()}/SKILLS/${SLUG.toUpperCase()}/?x=1`, `/${D}/skills/${SLUG}`, '?x=1'],
    ] as const) {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status(), from).toBe(301);
      expect(response.headers()['location'], from).toBe(`${pub(to)}${query}`);
    }
  });

  test('a redirect always lands on a page: its target answers 200, never 404', async ({
    request,
  }) => {
    const response = await request.get(`/${D.toUpperCase()}/SKILLS/${SLUG.toUpperCase()}/`);
    expect(new URL(response.url()).pathname).toBe(pub(`/${D}/skills/${SLUG}`));
    expect(response.status()).toBe(200);
  });

  test('a URL that names nothing is a direct 404, never a redirect to one', async ({ request }) => {
    for (const path of [
      `/${D.toUpperCase()}/NOTHING/`,
      '/xx/',
      '/xx',
      '/zz/docs/',
      '/zz/docs',
      `/${D}/Nothing`,
      `/${D}/Nothing/`,
      `/${OTHER}/nothing`,
      `/${OTHER}/nothing/`,
      `/${D.toUpperCase()}/SKILLS/NO-SUCH-ENTRY/`,
      `/${D}/skills/No-Such-Article`,
      pub(`/${D}/skills/${SLUG}/extra`),
      wrongSlash(pub(`/${D}/skills/${SLUG}/extra`)),
      `/${OTHER}/skills/%d9%85%d9%82%d8%a7%d9%84`,
      `/${OTHER}/skills/%D9%85%D9%82%D8%A7%D9%84/`,
      `/${OTHER}/skills/مقال`,
    ]) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(404);
      expect(response.headers()['location'], path).toBeUndefined();
    }
  });

  test('only GET and HEAD are redirected: a 301 would turn a POST into a GET and lose the body', async ({
    request,
  }) => {
    for (const path of [
      `/${OTHER.toUpperCase()}/docs/`,
      `/${OTHER.toUpperCase()}/docs`,
      wrongSlash(pub(`/${OTHER}/docs`)),
    ]) {
      const response = await request.post(path, { data: 'x=1', maxRedirects: 0 });
      // The framework may still answer 307 (it keeps the method); 301 is what would lose the body.
      expect(response.status(), path).not.toBe(301);
    }
  });

  test('a POST to a URL that names nothing is a direct 404, never a redirect to one', async ({
    request,
  }) => {
    for (const path of ['/zz', '/zz/', `/${OTHER}/nothing`, `/${OTHER}/nothing/`]) {
      const response = await request.post(path, { data: 'x=1', maxRedirects: 0 });
      expect(response.status(), path).toBe(404);
      expect(response.headers()['location'], path).toBeUndefined();
    }
  });
});

test.describe('not found', () => {
  for (const path of [
    '/zz',
    '/zz/docs',
    '/xx/docs',
    `/${D.toUpperCase()}/docs/extra`,
    `/${D}/nothing/extra`,
    `/${OTHER}/does-not-exist`,
    `/${D}/skills/no-such-article`,
    `/${OTHER}/skills/x/y`,
  ]) {
    test(`${path} is a real 404, noindex, with a title`, async ({ request }) => {
      // Both slash spellings: neither one may be redirected to the other before the 404.
      for (const spelling of [path, wrongSlash(path)]) {
        const response = await request.get(spelling, { maxRedirects: 0 });
        expect(response.status(), spelling).toBe(404);
        expect(response.headers()['x-robots-tag'], spelling).toContain('noindex');
        const html = await response.text();
        expect(metaContent(html, 'name', 'robots'), spelling).toContain('noindex');
        expect(titles(html), spelling).toHaveLength(1);
        expect(html, spelling).not.toContain('rel="canonical"');
      }
    });
  }

  test('the 404 page speaks the language of the URL', async ({ request }) => {
    expect(await (await request.get(pub('/en/nope'))).text()).toContain('Page not found');
    expect(await (await request.get(pub('/ar/nope'))).text()).toContain('الصفحة غير موجودة');
  });

  test('missing build files are 404, not the app', async ({ request }) => {
    const response = await request.get('/assets/does-not-exist.js');
    expect(response.status()).toBe(404);
  });
});
