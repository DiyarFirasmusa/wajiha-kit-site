// The real route tree, loaded in memory (no server): what each kind of URL matches, which status the matches
// carry, and what the root head puts in the title and robots meta. This is what makes a 404 for an unmatched
// URL keep its title and `noindex`, without reading any private router field (see failed-page.ts).
import { describe, expect, it } from 'vitest';
import { loadRoute as load } from '@/test/load-route';

describe('route tree', () => {
  it('a real page is not a failure, and carries a typed locale param', async () => {
    const result = await load('/en/docs');
    expect(result.failure).toBeUndefined();
    expect(result.matches.at(-1)?.routeId).toBe('/$locale/docs');
    expect(result.matches.at(-1)?.params).toEqual({ locale: 'en' });
  });

  it('an unmatched URL under a language is a notFound failure with a title and noindex', async () => {
    for (const path of ['/en/nothing', '/ar/a/b/c', '/en/docs/extra']) {
      const result = await load(path);
      expect(result.failure, path).toBe('notFound');
      expect(result.matches.at(-1)?.routeId, path).toBe('/$locale/$');
      // The 404 is drawn by the splat route itself, a child of the language layout (header and footer stay).
      expect(result.matches.find((match) => match.status === 'notFound')?.routeId, path).toBe(
        '/$locale/$',
      );
      expect(result.title, path).toEqual({
        title: path.startsWith('/ar') ? 'الصفحة غير موجودة' : 'Page not found',
      });
      expect(result.robots, path).toEqual({ name: 'robots', content: 'noindex, nofollow' });
    }
  });

  it('an unknown language is not a /$locale match: it falls to the root splat and is a notFound failure', async () => {
    for (const path of ['/zz/docs', '/zz', '/xx/skills/x', '/EN/docs']) {
      const result = await load(path);
      expect(
        result.matches.some((match) => match.routeId === '/$locale'),
        path,
      ).toBe(false);
      expect(result.failure, path).toBe('notFound');
      expect(result.robots, path).toEqual({ name: 'robots', content: 'noindex, nofollow' });
    }
  });

  it('a missing skill is a notFound failure; a real one loads its entry', async () => {
    expect((await load('/en/skills/no-such-skill')).failure).toBe('notFound');
    const real = await load('/en/skills/review');
    expect(real.failure).toBeUndefined();
    expect(real.matches.at(-1)?.loaderData).toMatchObject({ slug: 'review' });
  });
});
