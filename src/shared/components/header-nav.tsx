import { Link } from '@tanstack/react-router';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { navItemFor, type PageRoute } from '@/config/nav.config';
import { useNavGlide } from '@/shared/hooks/use-nav-glide';
import type { Locale } from '@/shared/lib/i18n/languages';

/** The parts of the home page, in its order, each named with the number its own mark carries. */
export const HOME_PARTS = [
  { id: 'builds', labelKey: 'nav.builds' },
  { id: 'why', labelKey: 'nav.why' },
  { id: 'foundation', labelKey: 'nav.foundation' },
  { id: 'example', labelKey: 'nav.example' },
] as const;
export const HOME_PART_IDS: readonly string[] = HOME_PARTS.map((part) => part.id);

/** The phone menu's first group: the guide pages people start from. */
const START_HERE = [
  '/$locale/docs',
  '/$locale/guide',
  '/$locale/get-started',
  '/$locale/project-types',
  '/$locale/examples',
  '/$locale/developers',
] as const satisfies readonly PageRoute[];

/** Where a link shows: in the phone menu, in the desktop row, or both (chrome.css reads the class). */
type Shown = 'phone' | 'desktop' | 'both';

const shownClass: Record<Shown, string | undefined> = {
  phone: 'is-phone',
  desktop: 'is-desktop',
  both: undefined,
};

interface HeaderNavProps {
  locale: Locale;
  isHome: boolean;
  isOpen: boolean;
  /** The home part being read, marked as the current location. */
  reading: string | undefined;
  onNavigate: () => void;
}

/**
 * The header's links, one list for the phone menu and the desktop row (each link once, so a screen reader
 * hears no doubles). On the home page the desktop row names the home's parts with their numbers; on every
 * other page it serves the guide (Home, Get started, Questions). Both end with the guide. The phone menu
 * holds the home's parts, the pages people start from, help and the full guide. Drawn by chrome.css: the live
 * site's `.top-nav` row from 80rem, its `.menu nav` panel below.
 */
export function HeaderNav({ locale, isHome, isOpen, reading, onNavigate }: HeaderNavProps) {
  const { t } = useTranslation();
  const navRef = useRef<HTMLElement>(null);
  useNavGlide(navRef);
  const page = (to: PageRoute, shown: Shown) => {
    const item = navItemFor(to);
    return (
      <Link
        key={item.id}
        to={item.to}
        params={{ locale }}
        activeOptions={{ exact: true }}
        className={shownClass[shown]}
        onClick={onNavigate}
      >
        {t(item.labelKey)}
      </Link>
    );
  };

  return (
    <nav
      ref={navRef}
      id="site-nav"
      aria-label={t('nav.main')}
      className="top-nav"
      data-open={isOpen ? 'true' : undefined}
    >
      <span className="nav-glide" aria-hidden="true" />
      <div>
        {HOME_PARTS.map((part, index) => {
          const shown: Shown = isHome ? 'both' : 'phone';
          const body = (
            <>
              <small dir="ltr">{index + 1}</small>
              {t(part.labelKey)}
            </>
          );
          return isHome ? (
            <a
              key={part.id}
              href={`#${part.id}`}
              aria-current={reading === part.id ? 'location' : undefined}
              className={shownClass[shown]}
              onClick={onNavigate}
            >
              {body}
            </a>
          ) : (
            <Link
              key={part.id}
              to="/$locale"
              params={{ locale }}
              hash={part.id}
              activeOptions={{ includeHash: true }}
              className={shownClass[shown]}
              onClick={onNavigate}
            >
              {body}
            </Link>
          );
        })}
        {isHome ? null : page('/$locale', 'desktop')}
      </div>
      <div>
        <p>{t('nav.startHere')}</p>
        {START_HERE.map((to) =>
          page(to, to === '/$locale/get-started' && !isHome ? 'both' : 'phone'),
        )}
      </div>
      <div>
        <p>{t('nav.help')}</p>
        {page('/$locale/questions', isHome ? 'phone' : 'both')}
      </div>
      <div className="is-phone">
        <Link to="/$locale/docs" params={{ locale }} onClick={onNavigate}>
          {t('nav.allPages')}
        </Link>
      </div>
      <div className="is-desktop">{page('/$locale/docs', 'desktop')}</div>
    </nav>
  );
}
