import { useEffect, type ReactNode } from 'react';
import type { GuideFrameData, PageId } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { DocsTree } from './docs-tree';
import { GuideHead, type HeadTone } from './guide-head';
import type { MarkBlock } from './guide-mark';
import { GuidePager } from './guide-pager';
import { OnThisPage, type TocItem } from './on-this-page';
import { useActiveSection } from './use-active-section';

// The kind pages light their own block of the mark; every other page shows all four.
const LIT: Partial<Record<PageId, MarkBlock>> = { rules: 0, skills: 1, agents: 2, checks: 3 };
// The pages you read to act carry the orange thread in their title; the reference pages carry an ivory one.
const ORANGE: ReadonlySet<PageId> = new Set<PageId>([
  'docs',
  'guide',
  'get-started',
  'project-types',
  'examples',
  'developers',
  'skills',
]);

interface GuideFrameProps {
  locale: Locale;
  /** From the route's loader: getGuideFrame(here, locale). */
  frame: GuideFrameData;
  /** The page's Blocks in order (their ids and titles): "On this page" lists them. */
  toc: readonly TocItem[];
  /** The page's body: Blocks, and the facts row (Glance) first on an entry page. */
  children: ReactNode;
}

/** The part being read gets .is-reading, so its title lights (guide-live.css). */
function useReadingMark(current: string | undefined, first: string | undefined) {
  useEffect(() => {
    const id = current ?? first;
    const part = id === undefined ? null : document.getElementById(id);
    part?.classList.add('is-reading');
    return () => part?.classList.remove('is-reading');
  }, [current, first]);
}

/**
 * The frame of every guide page, as the live site drew it (.doc): the page list, the head (the mark, the trail, the
 * one h1, the summary), "On this page", the body and previous / next. It sits inside the layout's <main>.
 */
export function GuideFrame({ locale, frame, toc, children }: GuideFrameProps) {
  const current = useActiveSection(toc.map(({ id }) => id));
  useReadingMark(current, toc[0]?.id);
  const tone: HeadTone = ORANGE.has(frame.section) ? 'orange' : 'ink';
  return (
    <div className="doc" data-section={frame.section}>
      <DocsTree key={frame.here} locale={locale} groups={frame.tree} />
      <div className="column">
        <GuideHead locale={locale} frame={frame} lit={LIT[frame.section]} tone={tone} />
        <OnThisPage items={toc} current={current} variant="fold" />
        <article className="doc-article">
          {children}
          <GuidePager
            locale={locale}
            previous={frame.previous}
            next={frame.next}
            sectionName={frame.sectionName}
          />
        </article>
      </div>
      <OnThisPage items={toc} current={current} variant="rail" />
    </div>
  );
}
