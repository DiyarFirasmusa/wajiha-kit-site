import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { siteName } from '@/config/site.config';
import { version } from '@/content/kit/plugin';
import { GuideSearch } from '@/shared/components/guide-search';
import { HOME_PART_IDS, HeaderNav } from '@/shared/components/header-nav';
import { LanguageSwitcher } from '@/shared/components/language-switcher';
import { ThemeToggle } from '@/shared/components/theme-toggle';
import { useHeaderScroll } from '@/shared/components/use-header-scroll';
import type { Locale } from '@/shared/lib/i18n/languages';
import { cx } from '@/shared/utils/cx';

const NO_PARTS: readonly string[] = [];

/**
 * The header of every page, drawn as the live site drew it (chrome.css, its class names): fixed over the page,
 * the brand with its version, the guide search on guide pages, the parts of the home page or the guide's own
 * links, the language, the theme, Start, and the phone menu. On the home page it lifts into a floating console
 * bar once the page moves (wide screens).
 */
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

  return (
    <header className={cx('top', isHome && 'top-home', isScrolled && 'is-scrolled')}>
      <Link to="/$locale" params={{ locale }} className="brand">
        <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <rect x="4" y="4" width="56" height="12" rx="3" />
          <rect className="brand-menu" x="46" y="23" width="14" height="37" rx="3" />
          <rect className="brand-block" x="4" y="23" width="35" height="17" rx="3" />
          <rect x="4" y="47" width="35" height="13" rx="3" />
        </svg>
        <bdi>{siteName(locale)}</bdi>{' '}
        <small className="brand-version" dir="ltr">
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

      <Link to="/$locale/docs" params={{ locale }} className="top-docs">
        {t('nav.docs')}
      </Link>
      <LanguageSwitcher locale={locale} />
      <ThemeToggle />
      {isHome ? (
        <a href="#install" aria-label={t('nav.startLabel')} className="top-install">
          {t('nav.start')}
        </a>
      ) : (
        <Link
          to="/$locale"
          params={{ locale }}
          hash="install"
          aria-label={t('nav.startLabel')}
          className="top-install"
        >
          {t('nav.start')}
        </Link>
      )}
      <div className="menu">
        <button
          ref={toggleButton}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
          className="menu-button"
        >
          <i aria-hidden="true" />
        </button>
      </div>
      <span ref={progressRef} aria-hidden="true" className="progress" />
    </header>
  );
}
