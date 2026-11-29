import { Outlet } from '@tanstack/react-router';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { PageGround } from '@/shared/components/page-ground';
import { RouteAnnouncer } from '@/shared/components/route-announcer';
import { SelectionCopy } from '@/shared/components/selection-copy';
import { SiteFooter } from '@/shared/components/site-footer';
import { SiteHeader } from '@/shared/components/site-header';
import { useIdlePrefetch } from '@/shared/hooks/use-idle-prefetch';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The ground, header, main content and footer of every page under a language prefix. */
export function LocaleLayout({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  const mainRef = useRef<HTMLElement>(null);
  useIdlePrefetch(locale);
  return (
    <>
      <a
        href="#main"
        className="bg-text text-bg absolute start-2 -top-16 z-50 rounded-md px-4 py-2 font-semibold focus:top-2"
      >
        {t('common.skipToContent')}
      </a>
      <PageGround />
      <SiteHeader locale={locale} />
      <main ref={mainRef} id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter locale={locale} />
      <SelectionCopy scope={mainRef} />
      <RouteAnnouncer />
    </>
  );
}
