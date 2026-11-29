import { expect, test } from '@playwright/test';
import { DEFAULT_LOCALE, otherLocales } from '../../src/shared/lib/i18n/languages';
import { ENTRY } from '../fixtures/app';

/** A language that is not the default: the browser and cookie tests must move "/" away from the default. */
const OTHER = otherLocales(DEFAULT_LOCALE)[0] ?? DEFAULT_LOCALE;
import { metaContent, titles } from '../fixtures/html';

// A missing thing is a real 404, a moved thing is a 301, and "/" is a temporary redirect.
test.describe('redirects', () => {
  test('"/" goes to the default language, and keeps the query', async ({ request }) => {
    const response = await request.get('/?utm_source=x', { maxRedirects: 0 });
    expect(response.status()).toBe(302);
    expect(response.headers()['location']).toBe(`/${DEFAULT_LOCALE}?utm_source=x`);
    expect(response.headers()['vary']).toContain('Accept-Language');
  });

  test('"/" follows the browser language', async ({ request }) => {
    const response = await request.get('/', {
      maxRedirects: 0,
      headers: { 'accept-language': `${OTHER};q=0.9` },
    });
    expect(response.headers()['location']).toBe(`/${OTHER}`);
  });

  test('"/" prefers the saved language cookie', async ({ request }) => {
    const response = await request.get('/', {
      maxRedirects: 0,
      headers: { cookie: `lang=${OTHER}`, 'accept-language': DEFAULT_LOCALE },
    });
    expect(response.headers()['location']).toBe(`/${OTHER}`);
  });

  test('uppercase and trailing slashes get a permanent redirect to the one spelling', async ({
    request,
  }) => {
    for (const [from, to] of [
      ['/AR/Docs', '/ar/docs'],
      ['/en/', '/en'],
      ['/EN/SKILLS/', '/en/skills'],
      [`/en/Skills/${ENTRY.slug}/`, `/en/skills/${ENTRY.slug}`],
      ['/en/skills/?page=2', '/en/skills?page=2'],
      ['/AR//Docs//', '/ar/docs'],
      // A slug in another case goes to the stored spelling, in one hop, because that page exists.
      [`/en/skills/${ENTRY.slug.toUpperCase()}`, `/en/skills/${ENTRY.slug}`],
      [`/EN/SKILLS/${ENTRY.slug.toUpperCase()}/?x=1`, `/en/skills/${ENTRY.slug}?x=1`],
    ] as const) {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status(), from).toBe(301);
      expect(response.headers()['location'], from).toBe(to);
    }
  });

  test('a redirect always lands on a page: its target answers 200, never 404', async ({
    request,
  }) => {
    const response = await request.get(`/EN/SKILLS/${ENTRY.slug.toUpperCase()}/`);
    expect(response.url()).toMatch(new RegExp(`/en/skills/${ENTRY.slug}$`));
    expect(response.status()).toBe(200);
  });

  test('a URL that names nothing is a direct 404, never a redirect to one', async ({ request }) => {
    for (const path of [
      '/EN/NOTHING/',
      '/xx/',
      '/zz/docs/',
      '/en/Nothing',
      '/EN/SKILLS/NO-SUCH-ENTRY/',
      '/en/skills/No-Such-Article',
      `/en/skills/${ENTRY.slug}/extra`,
      '/ar/skills/%d9%85%d9%82%d8%a7%d9%84',
      '/ar/skills/%D9%85%D9%82%D8%A7%D9%84',
      '/ar/skills/مقال',
    ]) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(404);
      expect(response.headers()['location'], path).toBeUndefined();
    }
  });

  test('only GET and HEAD are redirected: a 301 would turn a POST into a GET and lose the body', async ({
    request,
  }) => {
    const response = await request.post('/AR/docs/', { data: 'x=1', maxRedirects: 0 });
    // The framework may still answer 307 (it keeps the method); 301 is what would lose the body.
    expect(response.status()).not.toBe(301);
  });
});

test.describe('not found', () => {
  for (const path of [
    '/zz',
    '/zz/docs',
    '/xx/docs',
    '/EN/docs/extra',
    '/en/nothing/extra',
    '/ar/does-not-exist',
    '/en/skills/no-such-article',
    '/ar/skills/x/y',
  ]) {
    test(`${path} is a real 404, noindex, with a title`, async ({ request }) => {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status()).toBe(404);
      expect(response.headers()['x-robots-tag']).toContain('noindex');
      const html = await response.text();
      expect(metaContent(html, 'name', 'robots')).toContain('noindex');
      expect(titles(html)).toHaveLength(1);
      expect(html).not.toContain('rel="canonical"');
    });
  }

  test('the 404 page speaks the language of the URL', async ({ request }) => {
    expect(await (await request.get('/en/nope')).text()).toContain('Page not found');
    expect(await (await request.get('/ar/nope')).text()).toContain('الصفحة غير موجودة');
  });

  test('missing build files are 404, not the app', async ({ request }) => {
    const response = await request.get('/assets/does-not-exist.js');
    expect(response.status()).toBe(404);
  });
});
