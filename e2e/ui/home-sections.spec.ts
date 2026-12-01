import { expect, test } from '../fixtures/app';

test.describe('home sections', () => {
  test('compare shows both sides next to each other on wide screens and pins on phones', async ({
    page,
    localized,
  }) => {
    await page.goto(localized('/'), { waitUntil: 'networkidle' });
    const sides = page.locator('.compare-section .vs-side');
    await expect(sides).toHaveCount(2);
    const first = await sides.nth(0).boundingBox();
    const second = await sides.nth(1).boundingBox();
    const wide = (page.viewportSize()?.width ?? 0) > 900;
    if (wide) {
      expect(Math.abs((first?.y ?? 0) - (second?.y ?? 1))).toBeLessThan(2);
    } else {
      await expect(page.locator('.compare-section')).toHaveAttribute('data-pin', '');
    }
  });
});
