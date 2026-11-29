import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { navItemFor, type PageRoute } from '@/config/nav.config';
import type { Locale } from '@/shared/lib/i18n/languages';
import { cx } from '@/shared/utils/cx';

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

/** Where a link shows: in the phone menu, in the desktop row, or both. */
type Shown = 'phone' | 'desktop' | 'both';

const shownClass: Record<Shown, string> = {
  phone: 'flex xl:hidden',
  desktop: 'hidden xl:flex',
  both: 'flex',
};

function linkClass(shown: Shown): string {
  return cx(
    shownClass[shown],
    'chrome-link relative min-h-12 items-center gap-2 border-b border-line text-text',
    'xl:min-h-11 xl:border-0 xl:text-sm xl:text-muted xl:hover:text-text',
    'aria-[current]:text-text aria-[current]:underline aria-[current]:decoration-accent aria-[current]:underline-offset-8',
  );
}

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
 * holds the home's parts, the pages people start from, help and the full guide.
 */
export function HeaderNav({ locale, isHome, isOpen, reading, onNavigate }: HeaderNavProps) {
  const { t } = useTranslation();
  const page = (to: PageRoute, shown: Shown) => {
    const item = navItemFor(to);
    return (
      <Link
        key={item.id}
        to={item.to}
        params={{ locale }}
        activeOptions={{ exact: true }}
        className={linkClass(shown)}
        onClick={onNavigate}
      >
        {t(item.labelKey)}
      </Link>
    );
  };
  const groupTitle = 'pt-4 pb-1 text-xs text-faint xl:hidden';

  return (
    <nav
      id="site-nav"
      aria-label={t('nav.main')}
      className={cx(
        'border-line bg-bg absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b px-gutter pt-2 pb-5',
        'xl:static xl:flex xl:max-h-none xl:items-center xl:gap-6 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0',
        isOpen ? 'grid' : 'hidden',
      )}
    >
      <div className="contents">
        {HOME_PARTS.map((part, index) => {
          const shown: Shown = isHome ? 'both' : 'phone';
          const body = (
            <>
              <small dir="ltr" className="chrome-number hidden font-mono text-xs xl:inline">
                {index + 1}
              </small>
              {t(part.labelKey)}
            </>
          );
          return isHome ? (
            <a
              key={part.id}
              href={`#${part.id}`}
              aria-current={reading === part.id ? 'location' : undefined}
              className={linkClass(shown)}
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
              className={linkClass(shown)}
              onClick={onNavigate}
            >
              {body}
            </Link>
          );
        })}
        {isHome ? null : page('/$locale', 'desktop')}
      </div>
      <div className="xl:contents">
        <p className={groupTitle}>{t('nav.startHere')}</p>
        {START_HERE.map((to) =>
          page(to, to === '/$locale/get-started' && !isHome ? 'both' : 'phone'),
        )}
      </div>
      <div className="xl:contents">
        <p className={groupTitle}>{t('nav.help')}</p>
        {page('/$locale/questions', isHome ? 'phone' : 'both')}
      </div>
      <Link
        to="/$locale/docs"
        params={{ locale }}
        className={cx(linkClass('phone'), 'mt-4')}
        onClick={onNavigate}
      >
        {t('nav.allPages')}
      </Link>
      {page('/$locale/docs', 'desktop')}
    </nav>
  );
}
