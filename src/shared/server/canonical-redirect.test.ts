import { describe, expect, it } from 'vitest';
import { toPublicPath } from '@/shared/lib/i18n/address';
import { DEFAULT_LOCALE, LOCALES } from '@/shared/lib/i18n/languages';
import { canonicalRedirectIfExists, type CanonicalSite } from './canonical-redirect';

// A fake site: two static pages and one slug route, whatever the real NAV and articles are.
const STORED = ['Plan-It', 'q4-plan', 'مقال'];
const RULES = ['Website/Performance', 'website/مقال'];
const DOCS = ['shared/git', 'dashboard/next/routing'];
const find = (list: string[], slug: string) =>
  list.find((stored) => stored === slug) ??
  list.find((stored) => stored.toLowerCase() === slug.toLowerCase());
const SITE: CanonicalSite = {
  staticSegments: new Set(['about', 'news']),
  pagePaths: new Set(['', '/about', '/news']),
  slugRoutes: {
    news: async (slug) => find(STORED, slug),
    rules: { segments: 2, resolve: async (slug) => find(RULES, slug) },
    docs: { segments: [2, 3], resolve: async (slug) => find(DOCS, slug) },
  },
};
const LANG = DEFAULT_LOCALE;

// Expected targets, and requests meant to be canonical, are written in the internal form (/<language>/...) and
// turned into the site's public form (ADDRESS), so the tests hold for any address style.
const pub = (internal: string) => toPublicPath(internal);
/** The public path with its trailing slash the wrong way round: never the canonical spelling. */
const wrongSlash = (path: string) => (path.endsWith('/') ? path.slice(0, -1) : `${path}/`);

const go = (path: string, method = 'GET') =>
  canonicalRedirectIfExists(new URL(`https://example.test${path}`), method, SITE);

describe('canonicalRedirectIfExists: redirects only to a page that exists', () => {
  it('fixes the case and slashes of a real page in one hop, keeping the query', async () => {
    expect(await go(`/${LANG.toUpperCase()}/About`)).toBe(pub(`/${LANG}/about`));
    expect(await go(wrongSlash(pub(`/${LANG}/about`)))).toBe(pub(`/${LANG}/about`));
    expect(await go(`/${LANG.toUpperCase()}/NEWS/?page=2`)).toBe(`${pub(`/${LANG}/news`)}?page=2`);
    expect(await go(`/${LANG.toUpperCase()}//About//`)).toBe(pub(`/${LANG}/about`));
    expect(await go('//')).toBe('/');
  });

  it('works for every language in the registry', async () => {
    for (const locale of LOCALES) {
      expect(await go(`/${locale.toUpperCase()}`)).toBe(pub(`/${locale}`));
      expect(await go(`/${locale.toUpperCase()}/About/`)).toBe(pub(`/${locale}/about`));
    }
  });

  it('matches a slug ignoring case and redirects to its stored spelling, in one hop', async () => {
    expect(await go(pub(`/${LANG}/news/PLAN-IT`))).toBe(pub(`/${LANG}/news/Plan-It`));
    expect(await go(pub(`/${LANG}/news/plan-it`))).toBe(pub(`/${LANG}/news/Plan-It`));
    expect(await go(`/${LANG.toUpperCase()}/NEWS/Q4-PLAN/`)).toBe(pub(`/${LANG}/news/q4-plan`));
    expect(await go(`${pub(`/${LANG}/news/Q4-Plan`)}?x=1`)).toBe(
      `${pub(`/${LANG}/news/q4-plan`)}?x=1`,
    );
  });

  it('leaves a slug that is already in its stored spelling alone', async () => {
    expect(await go(pub(`/${LANG}/news/Plan-It`))).toBeUndefined();
    expect(await go(pub(`/${LANG}/news/q4-plan`))).toBeUndefined();
  });

  it('an encoded slug is decoded to match, and redirected to the uppercase-hex spelling', async () => {
    const canonical = pub(`/${LANG}/news/%D9%85%D9%82%D8%A7%D9%84`);
    expect(await go(pub(`/${LANG}/news/%d9%85%d9%82%d8%a7%d9%84`))).toBe(canonical);
    expect(await go(canonical)).toBeUndefined();
    expect(await go(pub(`/${LANG}/news/مقال`))).toBeUndefined();
  });

  it('never redirects to a URL that would answer 404: it says nothing and the router answers 404', async () => {
    for (const path of [
      `/${LANG.toUpperCase()}/nothing/`,
      `/${LANG}/Nothing`,
      `/${LANG.toUpperCase()}/NEWS/NO-SUCH-SLUG/`,
      `/${LANG}/news/No-Such-Slug`,
      `/${LANG}/news/plan-it/extra`,
      `/${LANG}/about/extra/`,
      `/zz/about/`,
      `/ZZ/About`,
      `/${LANG}/news/%zz`,
      `/${LANG}/news/plan-it%20`,
      `/%5Cevil.example/`,
    ]) {
      expect(await go(path), path).toBeUndefined();
    }
  });

  it('never answers with a protocol-relative Location (another host)', async () => {
    for (const path of [
      '//evil.example/',
      '///Evil/x',
      '/.//evil.example/',
      `/${LANG}//evil.example`,
    ]) {
      const target = await go(path);
      expect(target === undefined || !target.startsWith('//'), path).toBe(true);
    }
  });

  it('only redirects GET and HEAD, and leaves assets, files and server functions alone', async () => {
    expect(await go(`/${LANG.toUpperCase()}/about/`, 'HEAD')).toBe(pub(`/${LANG}/about`));
    expect(await go(`/${LANG.toUpperCase()}/about/`, 'POST')).toBeUndefined();
    expect(await go('/assets/Styles-AbC123.css')).toBeUndefined();
    expect(await go('/_serverFn/AbCdEf')).toBeUndefined();
    expect(await go('/Favicon.SVG')).toBeUndefined();
  });

  it('a path that is already canonical, and the root, get nothing', async () => {
    expect(await go(pub(`/${LANG}`))).toBeUndefined();
    expect(await go(pub(`/${LANG}/about`))).toBeUndefined();
    expect(await go('/')).toBeUndefined();
  });

  it('a slug route is looked up only under its own parent segment', async () => {
    expect(await go(`/${LANG}/about/PLAN-IT`)).toBeUndefined();
    expect(await go(`/${LANG}/constructor/x`)).toBeUndefined();
  });
});

describe('slug routes deeper than one segment', () => {
  it('matches every segment ignoring case and redirects to the stored spelling', async () => {
    expect(await go(pub(`/${LANG}/rules/website/performance`))).toBe(
      pub(`/${LANG}/rules/Website/Performance`),
    );
    expect(await go(pub(`/${LANG}/rules/Website/Performance`))).toBeUndefined();
    expect(await go(`/${LANG}/rules/WEBSITE/مقال/`)).toBe(
      pub(`/${LANG}/rules/website/%D9%85%D9%82%D8%A7%D9%84`),
    );
  });

  it('a path with too few or too many segments, or an unknown slug, gets nothing', async () => {
    expect(await go(`/${LANG}/rules/website`)).toBeUndefined();
    expect(await go(`/${LANG}/rules/website/performance/extra`)).toBeUndefined();
    expect(await go(`/${LANG}/rules/website/nothing`)).toBeUndefined();
  });
});

describe('slug routes whose slugs differ in depth', () => {
  it('redirects a slug of every listed depth to its stored spelling', async () => {
    expect(await go(`/${LANG}/docs/Shared/GIT/`)).toBe(pub(`/${LANG}/docs/shared/git`));
    expect(await go(`/${LANG}/docs/Dashboard/Next/Routing`)).toBe(
      pub(`/${LANG}/docs/dashboard/next/routing`),
    );
    expect(await go(pub(`/${LANG}/docs/dashboard/next/routing`))).toBeUndefined();
  });

  it('a depth that is not listed, an escaped slash or a slug of another depth gets nothing', async () => {
    expect(await go(`/${LANG}/docs/shared`)).toBeUndefined();
    expect(await go(`/${LANG}/docs/a/b/c/d`)).toBeUndefined();
    expect(await go(`/${LANG}/docs/Dashboard/Next%2FRouting`)).toBeUndefined();
    expect(await go(`/${LANG}/docs/shared/git/extra`)).toBeUndefined();
  });
});
