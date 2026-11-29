import { Link } from '@tanstack/react-router';
import type { ParseKeys } from 'i18next';
import type { ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { navItemFor, type PageRoute } from '@/config/nav.config';
import { SITE, siteName } from '@/config/site.config';
import { version } from '@/content/kit/plugin';
import { KitMark } from '@/shared/components/icons';
import type { Locale } from '@/shared/lib/i18n/languages';

/** One footer link: a page of the site (by its NAV entry, or with its own label), or a page of the repository. */
type FooterLink =
  | { kind: 'page'; to: PageRoute; labelKey?: ParseKeys }
  | { kind: 'install'; labelKey: ParseKeys }
  | { kind: 'outside'; href: string; labelKey: ParseKeys };

const page = (to: PageRoute, labelKey?: ParseKeys): FooterLink => ({ kind: 'page', to, labelKey });
const outside = (href: string, labelKey: ParseKeys): FooterLink => ({
  kind: 'outside',
  href,
  labelKey,
});

/** The live site's five columns, in its order. */
const COLUMNS: readonly { titleKey: ParseKeys; links: readonly FooterLink[] }[] = [
  {
    titleKey: 'footer.groupStart',
    links: [
      { kind: 'install', labelKey: 'footer.startSteps' },
      page('/$locale/get-started', 'footer.stepByStep'),
      page('/$locale/project-types'),
      page('/$locale/examples'),
      page('/$locale/developers'),
    ],
  },
  {
    titleKey: 'footer.groupKit',
    links: [
      page('/$locale/docs'),
      page('/$locale/skills'),
      page('/$locale/agents'),
      page('/$locale/rules'),
      page('/$locale/checks'),
    ],
  },
  {
    titleKey: 'footer.groupHelp',
    links: [
      page('/$locale/questions'),
      page('/$locale/changelog'),
      page('/$locale/configuration'),
      page('/$locale/modes'),
    ],
  },
  {
    titleKey: 'footer.groupProject',
    links: [
      outside(SITE.repository, 'footer.source'),
      outside(
        `${SITE.repository}/blob/main/plugins/wajiha-kit/THIRD_PARTY_NOTICES.md`,
        'footer.notices',
      ),
      outside(`${SITE.repository}/issues`, 'footer.issues'),
      outside(`${SITE.repository}/security/advisories/new`, 'footer.security'),
    ],
  },
  {
    titleKey: 'footer.groupLegal',
    links: [page('/$locale/licence'), page('/$locale/privacy'), page('/$locale/terms')],
  },
];

const linkClass =
  'chrome-foot-link inline-flex min-h-11 items-center text-muted transition-colors hover:text-text';

function FooterAnchor({ link, locale }: { link: FooterLink; locale: Locale }) {
  const { t } = useTranslation();
  if (link.kind === 'outside') {
    return (
      <a href={link.href} className={linkClass}>
        {t(link.labelKey)}
      </a>
    );
  }
  if (link.kind === 'install') {
    return (
      <Link to="/$locale" params={{ locale }} hash="install" className={linkClass}>
        {t(link.labelKey)}
      </Link>
    );
  }
  return (
    <Link to={link.to} params={{ locale }} className={linkClass}>
      {t(link.labelKey ?? navItemFor(link.to).labelKey)}
    </Link>
  );
}

/** The credit's link inside the translated sentence (Trans puts the name in it). */
function AuthorLink({ children }: { children?: ReactNode }) {
  return (
    <a
      href={SITE.author.url}
      className="text-text inline-flex min-h-11 items-center underline underline-offset-4"
    >
      {children}
    </a>
  );
}

/**
 * The footer is a console window: the kit's strip on top (mark, name, branch, state), the page links in five
 * columns inside, and the closing line as its status bar (the credit, the independence note, the version).
 */
export function SiteFooter({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  return (
    <footer className="px-gutter relative pt-24 pb-8">
      <div className="border-line bg-console shadow-console max-w-page mx-auto overflow-hidden rounded-lg border">
        <div
          aria-hidden="true"
          className="border-line bg-console-bar flex items-center gap-3.5 border-b px-4.5 py-3"
        >
          <span className="text-text flex items-center gap-2 font-bold">
            <KitMark className="size-4.5" />
            <bdi>{siteName(locale)}</bdi>
          </span>
          <code
            dir="ltr"
            className="border-line text-faint hidden rounded-md border px-2.5 py-0.5 font-mono text-xs sm:inline"
          >
            {t('footer.branch')}
          </code>
          <span className="text-accent ms-auto flex items-center gap-2 text-xs">
            <i className="chrome-state bg-accent size-2 rounded-xs" />
            {t('footer.state')}
          </span>
        </div>

        <div className="grid gap-10 p-6 md:p-9 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-18">
          <p className="text-muted max-w-xs text-sm">{t('footer.blurb')}</p>
          <nav
            aria-label={t('footer.pages')}
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 xl:grid-cols-5"
          >
            {COLUMNS.map((column) => (
              <div key={column.titleKey}>
                <p className="chrome-foot-title text-text pb-1.5 text-sm font-semibold">
                  {t(column.titleKey)}
                </p>
                <ul className="mt-2 text-sm">
                  {column.links.map((link) => (
                    <li
                      key={
                        link.kind === 'page'
                          ? link.to
                          : link.kind === 'outside'
                            ? link.href
                            : 'install'
                      }
                    >
                      <FooterAnchor link={link} locale={locale} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="border-line bg-console-foot text-faint flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t px-4.5 py-3 font-mono text-xs">
          <p>
            <Trans
              i18nKey="footer.copyright"
              values={{ year: SITE.copyrightYear, name: SITE.author.name }}
              components={{
                author: <AuthorLink />,
              }}
            />
          </p>
          <p>{t('footer.independent')}</p>
          <p dir="ltr">{t('footer.version', { version })}</p>
        </div>
      </div>
    </footer>
  );
}
