import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getGuideFrame } from '@/content/guide';
import { createI18n, getFixedT } from '@/shared/lib/i18n/create-i18n';
import { LOCALES, type Locale } from '@/shared/lib/i18n/languages';
import { DocsTree } from './docs-tree';

/** The tree inside a tiny router (one splat page for every path), on the page of the skill "review". */
async function renderTree(locale: Locale) {
  const frame = await getGuideFrame({ kind: 'skills', slug: 'review' }, locale);
  const root = createRootRoute();
  const page = createRoute({
    getParentRoute: () => root,
    path: '$locale/$',
    component: () => <DocsTree locale={locale} groups={frame.tree} />,
  });
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [`/${locale}/skills/review`] }),
  });
  await act(async () => {
    await router.load();
  });
  render(
    <I18nextProvider i18n={createI18n(locale)}>
      <RouterProvider router={router} />
    </I18nextProvider>,
  );
}

describe('DocsTree', () => {
  beforeEach(() => {
    // The router scrolls to the top after a navigation; jsdom has no scrolling.
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  });

  for (const locale of LOCALES) {
    it(`${locale}: folds under one button on a phone, and marks the page being read`, async () => {
      const t = getFixedT(locale);
      const user = userEvent.setup();
      await renderTree(locale);
      const button = await screen.findByRole('button', { name: t('guideUi.allPages') });
      expect(button).toHaveAttribute('aria-expanded', 'false');
      await user.click(button);
      expect(button).toHaveAttribute('aria-expanded', 'true');
      const tree = screen.getByRole('navigation', { name: t('nav.docs') });
      expect(within(tree).getByRole('link', { name: 'review' })).toHaveAttribute(
        'aria-current',
        'page',
      );
    });
  }

  it('narrows the list as you type, and says when nothing matches', async () => {
    const t = getFixedT('en');
    const user = userEvent.setup();
    await renderTree('en');
    const search = await screen.findByRole('searchbox', { name: t('guideUi.treeSearch') });
    const tree = screen.getByRole('navigation', { name: t('nav.docs') });
    const before = within(tree).getAllByRole('link').length;

    await user.type(search, 'frontend-reviewer');
    const links = within(tree).getAllByRole('link');
    expect(links.length).toBeLessThan(before);
    expect(links.map((link) => link.textContent)).toContain('frontend-reviewer');
    expect(screen.getByText(t('guideUi.treeFound', { total: links.length }))).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, 'zzzz qqqq');
    expect(within(tree).queryAllByRole('link')).toHaveLength(0);
    expect(screen.getByText(t('guideUi.treeNone'))).toBeInTheDocument();
  });
});
