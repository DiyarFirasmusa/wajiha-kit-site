import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { navItemFor, type PageRoute } from '@/config/nav.config';
import { FallbackBoard } from '@/features/fallback/fallback-board';
import { buttonPrimary } from '@/shared/components/button-styles';
import { directionOf, otherLocales, toLocale } from '@/shared/lib/i18n/languages';

/** The places the board offers, the language root first (the e2e test follows the first link home). */
const NEAR: readonly PageRoute[] = [
  '/$locale',
  '/$locale/get-started',
  '/$locale/questions',
  '/$locale/docs',
];

/**
 * Rendered with HTTP 404, inside the site's header and footer when the language is in the URL: an empty
 * board in the page language, the same sentence in every other language under it, and the pages near here.
 */
export function NotFound() {
  const { t, i18n } = useTranslation();
  const locale = toLocale(i18n.language);
  return (
    <FallbackBoard
      code="404"
      label={t('error.notFoundLabel')}
      side={
        <>
          <p className="border-line text-text border-b pb-3 font-mono text-xs font-semibold tracking-widest uppercase">
            {t('error.notFoundNear')}
          </p>
          <ul className="mt-2">
            {NEAR.map((to) => (
              <li key={to}>
                <Link
                  to={to}
                  params={{ locale }}
                  className="text-text hover:text-accent flex min-h-11 items-center font-semibold"
                >
                  {to === '/$locale' ? t('error.notFoundStart') : t(navItemFor(to).labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </>
      }
      note={
        <>
          <p>{t('error.notFoundNote')}</p>
          <Link to="/$locale" params={{ locale }} className={buttonPrimary}>
            {t('error.goHome')}
          </Link>
        </>
      }
    >
      <h1 className="text-text text-4xl font-semibold">{t('error.notFoundHeading')}</h1>
      <p className="text-muted mt-2">{t('error.notFoundText')}</p>
      <div className="mt-auto pt-6">
        {otherLocales(locale).map((other) => (
          <p key={other} lang={other} dir={directionOf(other)} className="text-muted text-sm">
            {t('error.notFoundHeading', { lng: other })}
          </p>
        ))}
      </div>
    </FallbackBoard>
  );
}
