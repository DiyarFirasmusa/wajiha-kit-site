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
import { createI18n } from '@/shared/lib/i18n/create-i18n';
import { LOCALES, type Locale } from '@/shared/lib/i18n/languages';
import { HomePage } from './index';

/** The home page inside a tiny router (its links render as in the app). */
async function renderHome(locale: Locale) {
  const i18n = createI18n(locale);
  const root = createRootRoute();
  const page = createRoute({
    getParentRoute: () => root,
    path: '$locale',
    component: () => <HomePage locale={locale} />,
  });
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [`/${locale}`] }),
  });
  await act(async () => {
    await router.load();
  });
  render(
    <I18nextProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nextProvider>,
  );
  return i18n.t;
}

describe('HomePage', () => {
  beforeEach(() => {
    // The router scrolls to the top after a navigation; jsdom has no scrolling.
    vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
  });

  it.each(LOCALES)('has one h1 and an h2 for each of the five parts (%s)', async (locale) => {
    const t = await renderHome(locale);
    expect(await screen.findAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(t('home.heroTitle'));
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      t('home.buildsTitle'),
      t('home.compareTitle'),
      t('home.foundationTitle'),
      t('home.exampleTitle'),
      t('home.startTitle'),
    ]);
  });

  it('links each audience to its part of the developers page', async () => {
    const t = await renderHome('en');
    const list = await screen.findByRole('list', { name: t('home.audienceLabel') });
    const links = within(list).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/en/developers#who',
      '/en/developers#backend',
    ]);
  });

  it('shows one kind of project at a time and switches with the tabs', async () => {
    const user = userEvent.setup();
    const t = await renderHome('en');
    const website = await screen.findByRole('tab', { name: t('home.kindWebsiteTab') });
    expect(website).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent(t('home.kindWebsiteTitle'));

    await user.click(screen.getByRole('tab', { name: t('home.kindDashboardTab') }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent(t('home.kindDashboardTitle'));
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: t('home.kindBothTab') })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent(t('home.kindBothTitle'));
  });

  it('shows the foundation as a project tree whose four marked rows name the four cards', async () => {
    const t = await renderHome('en');
    const hub = (await screen.findByText(t('home.pane1Name'))).closest('.fd-hub');
    expect(hub).not.toBeNull();
    const rows = [...(hub?.querySelectorAll('.ft-row[data-n]') ?? [])];
    expect(rows.map((row) => row.getAttribute('data-n'))).toEqual(['1', '3', '2', '4']);
    expect(hub?.querySelectorAll('.fd-card')).toHaveLength(4);
    expect(within(hub as HTMLElement).getAllByText('returns/').length).toBeGreaterThan(1);
  });

  it('tells how it works as six steps on one thread, each node named by its step', async () => {
    const t = await renderHome('en');
    const heading = await screen.findByText(t('home.exampleTitle'));
    const part = heading.closest('section');
    expect(part).not.toBeNull();
    const steps = within(part as HTMLElement).getAllByRole('button', { name: /^[1-6] / });
    expect(steps).toHaveLength(6);
    expect(steps[0]).toHaveAccessibleName(`1 ${t('home.stop1')}`);
    expect(steps[5]).toHaveAccessibleName(`6 ${t('home.stop6')}`);
    const levels = within(part as HTMLElement).getAllByRole('button', { name: /^[1-6]\/[2-6] / });
    expect(levels).toHaveLength(3);
    expect(levels[0]).toHaveAccessibleName(`1/2 ${t('home.stop1')}, ${t('home.stop2')}`);
    expect(part?.querySelectorAll('.zz-row')).toHaveLength(6);
  });

  it('copies the install message without its direction marks and says so', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
    const t = await renderHome('ar');
    await user.click(await screen.findByRole('button', { name: t('home.copyMessage') }));
    const copied = String(writeText.mock.calls[0]?.[0]);
    expect(copied).toContain('claude plugin install wajiha-kit@wajiha-kit --scope project');
    expect(copied).not.toMatch(
      new RegExp(`[${String.fromCharCode(0x2066)}${String.fromCharCode(0x2069)}]`),
    );
    expect(screen.getAllByText(t('home.copyDone')).length).toBeGreaterThan(0);
    vi.unstubAllGlobals();
  });

  it('lets the visitor pause the opening run', async () => {
    const user = userEvent.setup();
    const t = await renderHome('en');
    const pause = await screen.findByRole('button', { name: t('home.chatPause') });
    expect(pause).toHaveAttribute('aria-pressed', 'false');
    await user.click(pause);
    expect(screen.getByRole('button', { name: t('home.chatPlay') })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
