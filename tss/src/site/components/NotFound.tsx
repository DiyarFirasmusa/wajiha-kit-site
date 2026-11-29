import { useRouterState } from '@tanstack/react-router';
import type { Locale } from '../content/types.ts';
import { Header } from './Header.tsx';
import { SiteFooter } from './SiteFooter.tsx';

const words = {
  en: {
    label: 'Not found',
    title: 'This page does not exist.',
    other: 'هذه الصفحة غير موجودة.',
    help: 'Check the address, or open the guide.',
    near: 'Pages near here',
    note: 'Nothing is saved or lost: only this address is empty.',
    home: 'Back to the start',
    links: [
      ['/', 'Start'],
      ['/get-started/', 'Get started'],
      ['/questions/', 'Questions'],
      ['/docs/', 'Guide'],
    ],
  },
  ar: {
    label: 'غير موجودة',
    title: 'هذه الصفحة غير موجودة.',
    other: 'This page does not exist.',
    help: 'تحقق من العنوان، أو افتح الدليل.',
    near: 'صفحات قريبة',
    note: 'لم يُحفظ شيء ولم يضع شيء: العنوان وحده فارغ.',
    home: 'العودة إلى البداية',
    links: [
      ['/ar/', 'البداية'],
      ['/ar/get-started/', 'ابدأ'],
      ['/ar/questions/', 'الأسئلة'],
      ['/ar/docs/', 'الدليل'],
    ],
  },
} as const;

/** The 404 page, as the Astro site's 404.astro drew it: an empty board in the page's language (Arabic under /ar/). */
export function NotFound() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const locale: Locale = path === '/ar' || path.startsWith('/ar/') ? 'ar' : 'en';
  const w = words[locale];
  return (
    <>
      <Header locale={locale} route={{ kind: 'page', id: 'guide' }} path={path} />
      <main id="content" className="missing" tabIndex={-1}>
        {/* An empty board: the same layout as every part of the site, with nothing in it. */}
        <div className="board tone-ink side-ink missing-board">
          <p className="board-top">
            <svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true">
              <rect x="5" y="5" width="54" height="12" rx="4" fill="rgb(241 237 231 / 0.28)" />
              <rect x="5" y="21" width="36" height="20" rx="4" fill="rgb(241 237 231 / 0.28)" />
              <rect x="45" y="21" width="14" height="38" rx="4" fill="rgb(241 237 231 / 0.28)" />
              <rect x="5" y="45" width="36" height="14" rx="4" fill="rgb(241 237 231 / 0.28)" />
            </svg>
            <span className="board-count" dir="ltr">
              404
            </span>
            <span>{w.label}</span>
          </p>
          <div className="board-main">
            <h1>{w.title}</h1>
            <p className="missing-help">{w.help}</p>
            <p
              className="missing-other"
              lang={locale === 'ar' ? 'en' : 'ar'}
              dir={locale === 'ar' ? 'ltr' : 'rtl'}
            >
              {w.other}
            </p>
          </div>
          <div className="board-side">
            <p className="board-side-title">{w.near}</p>
            <ul className="board-list">
              {w.links.map(([href, name]) => (
                <li key={href}>
                  <a href={href}>{name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="board-note">
            <p>{w.note}</p>
            <a className="hero-start" href={locale === 'ar' ? '/ar/' : '/'}>
              {w.home}
            </a>
          </div>
        </div>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
