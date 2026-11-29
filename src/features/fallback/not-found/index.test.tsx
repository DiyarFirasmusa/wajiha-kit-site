import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { act, render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it } from 'vitest';
import { createI18n, getFixedT } from '@/shared/lib/i18n/create-i18n';
import { LANGUAGES, LOCALES, otherLocales, type Locale } from '@/shared/lib/i18n/languages';
import { NotFound } from './index';

async function renderNotFound(locale: Locale) {
  const root = createRootRoute();
  const page = createRoute({ getParentRoute: () => root, path: '$locale/$', component: NotFound });
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [`/${locale}/nope`] }),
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

describe('NotFound', () => {
  it('says the page does not exist in the page language and in every other one', async () => {
    for (const locale of LOCALES) {
      const { unmount, container } = await renderNotFound(locale);
      expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
        getFixedT(locale)('error.notFoundHeading'),
      );
      for (const other of otherLocales(locale)) {
        const line = container.querySelector(`p[lang="${other}"]`);
        expect(line).toHaveTextContent(getFixedT(other)('error.notFoundHeading'));
        expect(line).toHaveAttribute('dir', LANGUAGES[other].dir);
      }
      unmount();
    }
  });

  it('offers the pages near here, the language root first, and a way back to the start', async () => {
    await renderNotFound('en');
    const links = await screen.findAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '/en');
    expect(screen.getByRole('link', { name: 'Questions' })).toHaveAttribute(
      'href',
      '/en/questions',
    );
    expect(screen.getByRole('link', { name: 'Back to the start' })).toHaveAttribute('href', '/en');
  });
});
