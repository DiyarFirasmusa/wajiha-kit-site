import { expect, test } from '@playwright/test';
import { SITE } from '../../src/config/site.config';
import { DEFAULT_LOCALE } from '../../src/shared/lib/i18n/languages';
import { toPublicPath } from '../fixtures/app';

// Limits and headers outside the page middleware: server function body size, and files served straight from public/ and the build.
test.describe('hardening', () => {
  test('a server function body over the limit is refused before it is read', async ({
    request,
  }) => {
    const response = await request.post('/_serverFn/anything', {
      data: 'x'.repeat(20 * 1024),
      headers: { 'content-type': 'application/json', 'sec-fetch-site': 'same-origin' },
    });
    expect(response.status()).toBe(413);
  });

  test('static files carry nosniff, and images a CSP that blocks scripts', async ({ request }) => {
    for (const path of ['/favicon.svg', SITE.ogImage.path]) {
      const headers = (await request.get(path)).headers();
      expect(headers['x-content-type-options'], path).toBe('nosniff');
      expect(headers['content-security-policy'], path).toContain("default-src 'none'");
      expect(headers['content-security-policy'], path).toContain('sandbox');
    }
    const manifest = (await request.get('/site.webmanifest')).headers();
    expect(manifest['x-content-type-options']).toBe('nosniff');
  });

  test('built JavaScript is sent compressed', async ({ request }) => {
    const html = await (await request.get(toPublicPath(`/${DEFAULT_LOCALE}`))).text();
    const script = /\/assets\/[^"]+\.js/.exec(html)?.[0];
    expect(script).toBeDefined();
    const response = await request.get(script ?? '', {
      headers: { 'accept-encoding': 'br, gzip' },
    });
    expect(response.headers()['content-encoding']).toMatch(/br|gzip/);
  });
});
