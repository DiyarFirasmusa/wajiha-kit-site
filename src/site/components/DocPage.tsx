import { useEffect, type ReactNode } from 'react';
import { startSiteScripts } from '../client/app.ts';
import { PAGES } from '../content/guide/pages.ts';
import { ui } from '../content/guide/ui.ts';
import type { Locale } from '../content/types.ts';
import { guideMeta, parentOf, type GuideRoute } from '../guide.ts';
import { pageUrl, routeUrl } from '../lib/links.ts';
import { DocsTree } from './DocsTree.tsx';
import { References } from './guide/blocks.tsx';
import { Header } from './Header.tsx';
import { SiteFooter } from './SiteFooter.tsx';
import { cx } from './util.ts';

// The same mark as the home page: on a kind's pages its own block shows in the kind's colour, on the other pages all four.
const markBlocks = [
  { x: 5, y: 5, w: 54, h: 12 },
  { x: 5, y: 21, w: 36, h: 20 },
  { x: 45, y: 21, w: 14, h: 38 },
  { x: 5, y: 45, w: 36, h: 14 },
];
// The head of a page is a board too: orange for the pages you read to act, a dark block for the reference pages.
const TONE: Record<string, string> = {
  rules: 'ink',
  skills: 'orange',
  agents: 'ink',
  checks: 'ink',
  licence: 'ink',
  privacy: 'ink',
  terms: 'ink',
  features: 'ink',
  questions: 'ink',
  configuration: 'ink',
  modes: 'ink',
  refactor: 'ink',
  changelog: 'ink',
};
const LIT: Record<string, number | undefined> = { rules: 0, skills: 1, agents: 2, checks: 3 };

/** The frame of every guide page, as the Astro site's DocPage.astro: header, the tree, the page's head, its body, the pager. */
export function DocPage({
  locale,
  route,
  references,
  children,
}: {
  locale: Locale;
  route: GuideRoute;
  references: Record<string, string>;
  children?: ReactNode;
}) {
  useEffect(() => {
    const page = new AbortController();
    startSiteScripts(page.signal);
    return () => page.abort();
  }, [locale, route]);
  const parent = parentOf(route);
  const info = PAGES[parent];
  const { siblings, at } = guideMeta(locale, route);
  const here = siblings[at]!;
  const before = siblings[at - 1];
  const after = siblings[at + 1];
  const detail = route.kind !== 'page';
  const heading = detail ? here.name : info.title[locale];
  // The last word of a page title carries the thread, as the last line of the home headline does.
  const match = detail
    ? null
    : heading.trim().match(/^(.*?)([\p{L}\p{N}][\p{L}\p{N}-]*)([.:?!؟]*)$/su);
  const firstWords = match?.[1] ?? '';
  const lastWord = match?.[2];
  const tail = match?.[3] ?? '';
  const tone = TONE[parent] ?? 'orange';
  const lit = LIT[parent];
  return (
    <References.Provider value={references}>
      <Header locale={locale} route={route} path={routeUrl(locale, route)} />
      <main className="doc" data-section={parent}>
        <DocsTree locale={locale} route={route} />
        <div className="column" id="content" tabIndex={-1}>
          <header className={cx('doc-head', 'board', 'board-head', `tone-${tone}`)} data-tilt="">
            <p className="board-top doc-eyebrow">
              <svg
                className="doc-mark"
                viewBox="0 0 64 64"
                width="28"
                height="28"
                aria-hidden="true"
              >
                {markBlocks.map((b, i) => (
                  <rect
                    key={i}
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx="4"
                    className={cx(`b${i}`, lit !== undefined && i !== lit && 'dim')}
                  />
                ))}
              </svg>
              <span>{PAGES[parent].name[locale]}</span>
            </p>
            <div className="board-main">
              <nav className="crumbs" aria-label={ui.whereYouAre[locale]}>
                {parent !== 'docs' && (
                  <a href={pageUrl(locale, 'docs')}>{PAGES.docs.name[locale]}</a>
                )}
                {detail ? (
                  <a href={pageUrl(locale, parent)}>{info.name[locale]}</a>
                ) : (
                  <span aria-current="page">{info.name[locale]}</span>
                )}
              </nav>
              <h1 className={cx(detail && 'is-name')}>
                {detail ? (
                  <bdi>{heading}</bdi>
                ) : lastWord ? (
                  <>
                    {firstWords}
                    <em>{lastWord}</em>
                    {tail}
                  </>
                ) : (
                  heading
                )}
              </h1>
              <p className="doc-summary">{here.about}</p>
            </div>
          </header>
          <details className="toc-mini" data-toc-mini="" hidden>
            <summary>{ui.onThisPage[locale]}</summary>
            <ol data-toc-mini-list="" />
          </details>
          <article className="doc-article">
            {children}
            <nav className="pager" aria-label={`${ui.previous[locale]} / ${ui.next[locale]}`}>
              {before ? (
                <a href={before.href}>
                  <span>{ui.previous[locale]}</span>
                  <bdi>{before.name}</bdi>
                </a>
              ) : (
                <p className="pager-here">
                  <span>{ui.whereYouAre[locale]}</span>
                  <bdi>{PAGES[parent].name[locale]}</bdi>
                </p>
              )}
              {after && (
                <a className="pager-next" href={after.href}>
                  <span>{ui.next[locale]}</span>
                  <bdi>{after.name}</bdi>
                </a>
              )}
            </nav>
          </article>
        </div>
        <aside className="toc" aria-label={ui.onThisPage[locale]} data-toc="" hidden>
          <p>{ui.onThisPage[locale]}</p>
          <ol data-toc-list="" />
        </aside>
      </main>
      <SiteFooter locale={locale} />
    </References.Provider>
  );
}
