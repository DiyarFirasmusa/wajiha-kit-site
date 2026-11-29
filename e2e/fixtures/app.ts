import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test as base, type Response } from '@playwright/test';
import { toInternalPath, toPublicPath } from '../../src/shared/lib/i18n/address';
import type { Locale } from '../../src/shared/lib/i18n/languages';

export type Language = Locale;

export type AppOptions = {
  /** The language this project visits (the URL prefix). */
  language: Language;
};

type AppFixtures = {
  /**
   * '/about' becomes the public URL of that page in the project's language: '/ar/about' or '/en/about' with the
   * foundation's defaults, '/about/' or '/ar/about/' with no default prefix and trailing slashes (ADDRESS).
   */
  localized: (path: string) => string;
  /**
   * The site's own text for a key in the project's language ('nav.docs'). Tests find buttons and
   * messages through it, so changing the demo copy in the locale files does not break them.
   */
  t: (key: string) => string;
  /**
   * Opens a language-free path and waits until React has taken over the page (the root sets
   * <html data-hydrated="true">). Click only after this: a click on server HTML is a plain browser action.
   */
  open: (path: string) => Promise<Response | null>;
  /** Fails the test on any console error or uncaught exception (hydration problems, CSP violations). */
  guardConsole: void;
};

type Strings = Record<string, Record<string, string>>;

// Every locale file of one language (any "locales/<language>.json" under src), merged like the app does.
// Read from disk, not imported: the app's own JSON imports need Vite.
const SRC = fileURLToPath(new URL('../../src', import.meta.url));

function readStrings(language: Language): Strings {
  const strings: Strings = {};
  for (const file of readdirSync(SRC, { recursive: true, encoding: 'utf8' })) {
    if (file.replaceAll('\\', '/').endsWith(`locales/${language}.json`)) {
      Object.assign(strings, JSON.parse(readFileSync(join(SRC, file), 'utf8')) as Strings);
    }
  }
  return strings;
}

export const test = base.extend<AppOptions & AppFixtures>({
  language: ['en', { option: true }],

  localized: async ({ language }, provide) => {
    await provide((path) => toPublicPath(`/${language}${path === '/' ? '' : path}`));
  },

  t: async ({ language }, provide) => {
    const strings = readStrings(language);
    await provide((key) => {
      const [group = '', name = ''] = key.split('.');
      const text = strings[group]?.[name];
      if (text === undefined) {
        throw new Error(`no "${key}" in the ${language} locale files`);
      }
      return text;
    });
  },

  open: async ({ page, localized }, provide) => {
    await provide(async (path) => {
      const response = await page.goto(localized(path));
      await expect(page.locator('html')).toHaveAttribute('data-hydrated', 'true');
      return response;
    });
  },

  guardConsole: [
    async ({ page }, provide) => {
      const problems: string[] = [];
      // Report every Content-Security-Policy violation as a console error. Chrome's own console line for a
      // blocked inline style or eval is not always an error, but a violation is always a bug here.
      await page.addInitScript(() => {
        document.addEventListener('securitypolicyviolation', (event) => {
          console.error(
            `CSP violation: ${event.violatedDirective} blocked ${event.blockedURI || 'inline'}`,
          );
        });
      });
      // Chrome logs a page that answers 404 as a console error. A test that opens a 404 page on purpose
      // expects that one line; any other failed request is still a problem.
      const expectedNotFound = new Set<string>();
      page.on('response', (response) => {
        if (response.status() === 404 && response.request().isNavigationRequest()) {
          expectedNotFound.add(response.url());
        }
      });
      page.on('console', (message) => {
        if (message.type() === 'error' && !expectedNotFound.has(message.location().url)) {
          problems.push(`console: ${message.text()}`);
        }
      });
      page.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));
      await provide();
      expect(problems, 'no console errors or uncaught exceptions').toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

/** A real guide entry with a slug: the review skill exists in every release of the kit. */
export const ENTRY = { slug: 'review' };

/** Every public page, language-free. Add a new page here and every spec that loops over it covers it. */
export const PAGES = [
  { name: 'home', path: '' },
  { name: 'docs', path: '/docs' },
  { name: 'get-started', path: '/get-started' },
  { name: 'skills', path: '/skills' },
  { name: 'skill', path: `/skills/${ENTRY.slug}` },
  { name: 'agent', path: '/agents/frontend-reviewer' },
  { name: 'rule', path: '/rules/website/performance' },
  { name: 'variant-rule', path: '/rules/dashboard/next/routing' },
  { name: 'check', path: '/checks/pre-tool-use' },
  { name: 'questions', path: '/questions' },
] as const;

/** A 404 page that still has the site header (unknown page under a valid language). */
export const NOT_FOUND_PATH = '/does-not-exist';

// Addresses: specs write a page in the internal form (/<language>/...) and request or expect its public form
// (ADDRESS in languages.ts), so they hold for every address style.
export { toInternalPath, toPublicPath };

/** True when a path is already written the one public way (what canonical, hreflang and the sitemap print). */
export function isPublicForm(path: string): boolean {
  return toPublicPath(toInternalPath(path)) === path;
}

/**
 * A public path with its trailing slash the other way round: never the canonical spelling, in any style. Not for
 * the root ("/"), which has no other spelling.
 */
export function wrongSlash(path: string): string {
  if (path === '/') {
    throw new Error('"/" has no other slash spelling');
  }
  return path.endsWith('/') ? path.slice(0, -1) : `${path}/`;
}

/** Matches a full URL whose path (and query) is exactly `pathAndQuery`, on any origin: for toHaveURL. */
export function urlWithPath(pathAndQuery: string): RegExp {
  return new RegExp(`^[a-z]+://[^/]+${pathAndQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);
}
