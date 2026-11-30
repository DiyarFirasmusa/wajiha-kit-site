import { AxeBuilder } from '@axe-core/playwright';
import { expect, NOT_FOUND_PATH, PAGES, test } from '../fixtures/app';

// Serious and critical problems fail. Runs in every project, so Arabic RTL, English LTR, phone and dark
// contrast are all covered by the same list of pages.
const TARGETS = [
  ...PAGES.map((page) => ({ name: page.name, path: page.path })),
  { name: '404', path: NOT_FOUND_PATH },
];

/** Every animation that ends (not the ones that loop) has finished. */
const SETTLED = () =>
  document
    .getAnimations()
    .every(
      (animation) =>
        animation.effect?.getComputedTiming().endTime === Infinity ||
        animation.playState === 'finished',
    );

test.describe('accessibility (axe, WCAG 2.2 AA)', () => {
  for (const target of TARGETS) {
    test(`${target.name}`, async ({ page, open }) => {
      // The loops of the page (a console that types, a bar that fills) are measured at rest: a frame in the
      // middle of one is not what a person reads, and it made this test pass or fail by the second.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await open(target.path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      // axe reads the colours on screen: a text that is still fading in would be measured half transparent.
      await page.waitForFunction(SETTLED);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const blocking = results.violations.filter((violation) =>
        ['serious', 'critical'].includes(violation.impact ?? ''),
      );
      expect(
        blocking.map((violation) => ({
          rule: violation.id,
          impact: violation.impact,
          nodes: violation.nodes.map((node) => node.target.join(' ')),
        })),
      ).toEqual([]);
    });
  }

  test('the phone menu is accessible when open', async ({ page, open, isMobile, t }) => {
    test.skip(!isMobile, 'phone only');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open('');
    await page.getByRole('button', { name: t('nav.openMenu') }).click();
    await page.waitForFunction(SETTLED);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? '')),
    ).toEqual([]);
  });

  test('the guide search is accessible with its results showing', async ({
    page,
    open,
    localized,
    t,
    isMobile,
  }) => {
    test.skip(isMobile, 'the search shows on wide screens');
    await open('/docs');
    await page.getByRole('searchbox', { name: t('nav.searchLabel') }).fill('review');
    await expect(
      page
        .getByRole('banner')
        .locator(`a[href="${localized('/skills/review')}"]`)
        .first(),
    ).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? '')),
    ).toEqual([]);
  });
});
