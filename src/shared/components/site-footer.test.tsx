import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { act, render, screen, within } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it } from 'vitest';
import { SITE } from '@/config/site.config';
import { version } from '@/content/kit/plugin';
import { createI18n, getFixedT } from '@/shared/lib/i18n/create-i18n';
import { LOCALES, type Locale } from '@/shared/lib/i18n/languages';
import { SiteFooter } from './site-footer';

async function renderFooter(locale: Locale) {
  const root = createRootRoute();
  const page = createRoute({
    getParentRoute: () => root,
    path: '$locale/$',
    component: () => <SiteFooter locale={locale} />,
  });
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [`/${locale}/questions`] }),
  });
  await act(async () => {
    await router.load();
  });
  return render(
    <I18nextProvider i18n={createI18n(locale)}>
      <RouterProvider router={router} />
    </I18nextProvider>,
  );
}

describe('SiteFooter', () => {
  it('groups the page links in five columns, in the page language', async () => {
    for (const locale of LOCALES) {
      const t = getFixedT(locale);
      const { unmount } = await renderFooter(locale);
      const nav = await screen.findByRole('navigation', { name: t('footer.pages') });
      for (const key of [
        'footer.groupStart',
        'footer.groupKit',
        'footer.groupHelp',
        'footer.groupProject',
        'footer.groupLegal',
      ] as const) {
        expect(within(nav).getByText(t(key))).toBeInTheDocument();
      }
      expect(within(nav).getByRole('link', { name: t('nav.questions') })).toHaveAttribute(
        'href',
        `/${locale}/questions`,
      );
      expect(within(nav).getByRole('link', { name: t('footer.startSteps') })).toHaveAttribute(
        'href',
        `/${locale}#install`,
      );
      unmount();
    }
  });

  it('credits the author with his GitHub page and links the repository, with no other contact', async () => {
    const { container } = await renderFooter('en');
    expect(await screen.findByRole('link', { name: SITE.author.name })).toHaveAttribute(
      'href',
      SITE.author.url,
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', SITE.repository);
    expect(container.querySelector('a[href^="mailto:"], a[href^="tel:"]')).toBeNull();
    expect(screen.getByText(`Wajiha Kit v${version}`)).toBeInTheDocument();
  });
});
