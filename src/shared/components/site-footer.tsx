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

function FooterAnchor({ link, locale }: { link: FooterLink; locale: Locale }) {
  const { t } = useTranslation();
  if (link.kind === 'outside') {
    return <a href={link.href}>{t(link.labelKey)}</a>;
  }
  if (link.kind === 'install') {
    return (
      <Link to="/$locale" params={{ locale }} hash="install">
        {t(link.labelKey)}
      </Link>
    );
  }
  return (
    <Link to={link.to} params={{ locale }}>
      {t(link.labelKey ?? navItemFor(link.to).labelKey)}
    </Link>
  );
}

/** The credit's link inside the translated sentence (Trans puts the name in it). */
function AuthorLink({ children }: { children?: ReactNode }) {
  return <a href={SITE.author.url}>{children}</a>;
}

/**
 * The footer, drawn as the live site drew it (chrome.css, its class names), is a console window: the kit's strip on top (mark, name, branch, state), the page links in five
 * columns inside, and the closing line as its status bar (the credit, the independence note, the version).
 */
export function SiteFooter({ locale }: { locale: Locale }) {
  const { t } = useTranslation();
  return (
    <footer className="foot">
      <div className="foot-window">
        <div aria-hidden="true" className="foot-bar">
          <span className="foot-bar-brand">
            <KitMark />
            <bdi>{siteName(locale)}</bdi>
          </span>
          <code dir="ltr">{t('footer.branch')}</code>
          <span className="foot-state">
            <i />
            {t('footer.state')}
          </span>
        </div>

        <div className="foot-top">
          <div className="foot-brand">
            <p>{t('footer.blurb')}</p>
          </div>
          <nav aria-label={t('footer.pages')} className="foot-columns">
            {COLUMNS.map((column) => (
              <div key={column.titleKey}>
                <p className="foot-title">{t(column.titleKey)}</p>
                <ul>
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

        <div className="foot-bottom">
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
          <p className="foot-version" dir="ltr">
            {t('footer.version', { version })}
          </p>
        </div>
      </div>
    </footer>
  );
}
