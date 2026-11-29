import { PAGES, SECTIONS, type PageId } from '../content/guide/pages.ts';
import { t } from '../content/guide/text.ts';
import { content } from '../content/index.ts';
import type { Locale } from '../content/types.ts';
import { pageUrl, routeUrl } from '../lib/links.ts';
import { version } from '../lib/plugin.ts';
import type { Route } from '../lib/routes.ts';

const PARENT = {
  home: undefined,
  skill: 'skills',
  agent: 'agents',
  rule: 'rules',
  hook: 'checks',
} as const;
// Every part of the home page, numbered as each part's own mark numbers it (the fifth, Start, is the button).
const places = [
  ['builds', t('What you can build', 'ماذا تبني')],
  ['why', t('Compare', 'قارن')],
  ['foundation', t('Foundation', 'الأساس')],
  ['example', t('How it works', 'كيف تعمل')],
] as const;
const allPages = t('All pages of the guide', 'كل صفحات الدليل');
const searchWords = {
  label: t('Search the guide', 'ابحث في الدليل'),
  hint: t('Search the guide: table, Arabic, upload…', 'ابحث في الدليل: جدول، عربي، رفع…'),
};

/** The header of every page: on the home page it names its parts; on a guide page it serves the guide. */
export function Header({ locale, route, path }: { locale: Locale; route: Route; path: string }) {
  const { chrome } = content[locale];
  const other: Locale = locale === 'en' ? 'ar' : 'en';
  const home = route.kind === 'home';
  const start = home ? '' : routeUrl(locale, { kind: 'home' });
  const current: PageId | undefined = route.kind === 'page' ? route.id : PARENT[route.kind];
  // On a guide page the header serves the guide: a search over every page, and the pages people come back to.
  const guideLinks = [
    [routeUrl(locale, { kind: 'home' }), t('Home', 'الرئيسية')],
    [pageUrl(locale, 'get-started'), PAGES['get-started'].name],
    [pageUrl(locale, 'questions'), PAGES.questions.name],
  ] as const;
  const docs = pageUrl(locale, 'docs');
  return (
    <>
      <a className="skip" href="#content">
        {chrome.skip}
      </a>
      <header className="top">
        <a className="brand" href={home ? '#intro' : start}>
          <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
            <rect x="4" y="4" width="56" height="12" rx="3" />
            <rect className="brand-menu" x="46" y="23" width="14" height="37" rx="3" />
            <rect className="brand-block" x="4" y="23" width="35" height="17" rx="3" />
            <rect x="4" y="47" width="35" height="13" rx="3" />
          </svg>
          <bdi>{locale === 'ar' ? 'واجهة' : 'Wajiha Kit'}</bdi>
          <small className="brand-version" dir="ltr">
            v{version}
          </small>
        </a>
        {!home && (
          <label className="top-search">
            <span className="sr-only">{searchWords.label[locale]}</span>
            <input
              type="search"
              placeholder={searchWords.hint[locale]}
              autoComplete="off"
              data-top-search=""
            />
            <kbd aria-hidden="true">Ctrl K</kbd>
          </label>
        )}
        <nav className="top-nav" aria-label={chrome.sections}>
          {home
            ? places.map(([id, name], i) => (
                <a key={id} href={`${start}#${id}`}>
                  <small dir="ltr">{i + 1}</small>
                  {name[locale]}
                </a>
              ))
            : guideLinks.map(([href, name]) => (
                <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>
                  {name[locale]}
                </a>
              ))}
          <a className="nav-docs" href={docs} aria-current={path === docs ? 'page' : undefined}>
            {PAGES.docs.name[locale]}
          </a>
        </nav>
        <a className="top-docs" href={docs} aria-current={path === docs ? 'page' : undefined}>
          {PAGES.docs.name[locale]}
        </a>
        <a
          className="language"
          href={routeUrl(other, route)}
          lang={other}
          hrefLang={other}
          data-language=""
          title={chrome.switchLanguage}
        >
          <svg className="language-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z" />
          </svg>
          <span className="sr-only">{chrome.switchLanguage}</span>
        </a>
        <a
          className="top-install"
          href={`${start}#install`}
          aria-label={t('Start the install', 'ابدأ التثبيت')[locale]}
        >
          {chrome.install}
        </a>
        <details className="menu" data-menu="">
          <summary>
            <span className="sr-only">{chrome.menu}</span>
            <i aria-hidden="true" />
          </summary>
          <nav aria-label={chrome.menu}>
            <div>
              {places.map(([id, name]) => (
                <a key={id} href={`${start}#${id}`}>
                  {name[locale]}
                </a>
              ))}
            </div>
            {SECTIONS.slice(0, 2).map(({ title, pages }, i) => (
              <div key={i}>
                <p>{title[locale]}</p>
                {pages.map((id) => (
                  <a
                    key={id}
                    href={pageUrl(locale, id)}
                    aria-current={id === current ? 'page' : undefined}
                  >
                    {PAGES[id].name[locale]}
                  </a>
                ))}
              </div>
            ))}
            <div>
              <a href={docs}>{allPages[locale]}</a>
            </div>
          </nav>
        </details>
        <span className="progress" aria-hidden="true" data-progress="" />
      </header>
    </>
  );
}
