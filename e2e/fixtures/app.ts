import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test as base, type Response } from '@playwright/test';
import type { Locale } from '../../src/shared/lib/i18n/languages';

export type Language = Locale;

export type AppOptions = {
  /** The language this project visits (the URL prefix). */
  language: Language;
};

type AppFixtures = {
  /** '/docs/' stays '/docs/' in English and becomes '/ar/docs/' in Arabic (English has no prefix, as on the live site). */
  localized: (path: string) => string;
  /**
   * The site's own text for a key in the project's language ('contact.submit'). Tests find buttons and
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
  language: ['ar', { option: true }],

  localized: async ({ language }, provide) => {
    await provide((path) => {
      const page = path === '' ? '/' : path;
      return language === 'en' ? page : `/ar${page}`;
    });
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

/** A sample of every kind of page, language-free: the home page, topic pages, and one skill, specialist, rule and check. */
export const PAGES = [
  { name: 'home', path: '' },
  { name: 'guide', path: '/docs/' },
  { name: 'get-started', path: '/get-started/' },
  { name: 'questions', path: '/questions/' },
  { name: 'changelog', path: '/changelog/' },
  { name: 'skill', path: '/skills/review/' },
  { name: 'agent', path: '/agents/frontend-reviewer/' },
  { name: 'rule', path: '/rules/shared/scope/' },
  { name: 'check', path: '/checks/pre-tool-use/' },
] as const;

/** A 404 page that still has the site header (unknown page under a valid language). */
export const NOT_FOUND_PATH = '/does-not-exist/';
