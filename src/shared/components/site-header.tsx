import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { siteName } from '@/config/site.config';
import { version } from '@/content/kit/plugin';
import { GuideSearch } from '@/shared/components/guide-search';
import { HOME_PART_IDS, HeaderNav } from '@/shared/components/header-nav';
import { ArrowIcon, CloseIcon, KitMark, MenuIcon } from '@/shared/components/icons';
import { LanguageSwitcher } from '@/shared/components/language-switcher';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import { useHeaderScroll } from '@/shared/components/use-header-scroll';
import type { Locale } from '@/shared/lib/i18n/languages';

const NO_PARTS: readonly string[] = [];

const startClass =
  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-primary px-3 font-semibold text-on-primary transition-colors hover:bg-primary-hover sm:px-5';

export function SiteHeader({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  // Phone menu: UI state of this one component, so it is plain state, not a store. It remembers the page it
  // was opened on and closes when the page changes, so the browser's Back and Forward buttons close it too (a
  // menu left open over the new page would hide it). Adjusting state while rendering is React's way to reset
  // state when an input changes, with no extra render pass through an effect.
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [openOn, setOpenOn] = useState<string | undefined>(undefined);
  if (openOn !== undefined && openOn !== pathname) {
    setOpenOn(undefined);
  }
  const open = openOn !== undefined;
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : undefined);
  const toggleButton = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  // The home page is the language root: its header names the home's parts and links to them by hash.
  const isHome = pathname.replace(/\/$/, '') === `/${locale}`;
  const { isScrolled, reading } = useHeaderScroll(progressRef, isHome ? HOME_PART_IDS : NO_PARTS);

  // Escape closes the open phone menu and puts focus back on its button.
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenOn(undefined);
        toggleButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const startBody = (
    <>
      {t('nav.start')}
      <ArrowIcon className="size-4" />
    </>
  );

  return (
    <header
      className="chrome-header sticky top-0 z-40 h-16 xl:h-19"
      data-scrolled={isScrolled ? 'true' : undefined}
    >
      {/* At rest the bar is a veil over the grid; once the page moves it lifts into a floating console bar
          (wide screens). Both layers only fade and scale: nothing in the layout moves. */}
      <span aria-hidden="true" className="chrome-rest" />
      <span aria-hidden="true" className="chrome-float" />
      <span ref={progressRef} aria-hidden="true" className="chrome-progress" />
      <div className="px-gutter max-w-page relative mx-auto flex h-full items-center gap-1.5 sm:gap-3 xl:gap-5">
        <Link
          to="/$locale"
          params={{ locale }}
          className="chrome-brand text-text me-auto flex min-h-11 shrink-0 items-center gap-2.5 text-base font-semibold whitespace-nowrap sm:text-xl"
        >
          <KitMark className="hidden size-7 shrink-0 min-[24rem]:block" />
          <bdi>{siteName(locale)}</bdi>{' '}
          <small
            dir="ltr"
            className="border-accent/45 bg-accent/10 text-accent rounded-pill hidden border px-1.5 font-mono text-xs sm:inline"
          >
            {t('nav.version', { version })}
          </small>
        </Link>

        {isHome ? null : <GuideSearch locale={locale} />}

        <HeaderNav
          locale={locale}
          isHome={isHome}
          isOpen={open}
          reading={reading}
          onNavigate={() => setOpen(false)}
        />

        <LanguageSwitcher locale={locale} />
        <ThemeToggle />
        {isHome ? (
          <a href="#install" aria-label={t('nav.startLabel')} className={startClass}>
            {startBody}
          </a>
        ) : (
          <Link
            to="/$locale"
            params={{ locale }}
            hash="install"
            aria-label={t('nav.startLabel')}
            className={startClass}
          >
            {startBody}
          </Link>
        )}
        <button
          ref={toggleButton}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          className="text-text hover:text-accent inline-flex size-11 shrink-0 items-center justify-center rounded-md xl:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
