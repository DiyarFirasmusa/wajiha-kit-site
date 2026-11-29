import { useTranslation } from 'react-i18next';
import type { GuideFrameData } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { cx } from '@/shared/utils/cx';
import { GuideLink } from './guide-link';
import { GuideMark, type MarkBlock } from './guide-mark';
import { splitLastWord } from './split-title';

/** "orange": the pages you read to act (the guide, skills). "ink": the reference pages. */
export type HeadTone = 'orange' | 'ink';

interface GuideHeadProps {
  locale: Locale;
  frame: Pick<GuideFrameData, 'trail' | 'sectionName' | 'title' | 'titleIsName' | 'summary'>;
  /** The block of the mark that is lit on a kind's pages; all four elsewhere. */
  lit?: MarkBlock;
  tone: HeadTone;
}

/** The head of a guide page, a board as on the live site: the bar with the mark, then the trail, the one h1 and the summary. */
export function GuideHead({ locale, frame, lit, tone }: GuideHeadProps) {
  const { t } = useTranslation();
  const { trail, sectionName, title, titleIsName, summary } = frame;
  // An entry's own name is the h1, so its trail stops at its section (all links); a topic page's trail ends with
  // itself (not a link).
  const links = trail.slice(0, -1);
  const here = titleIsName ? undefined : trail.at(-1);
  const split = titleIsName ? undefined : splitLastWord(title);
  return (
    <header className={cx('doc-head board board-head', `tone-${tone}`)}>
      <p className="board-top doc-eyebrow">
        <GuideMark lit={lit} />
        <span>{sectionName}</span>
      </p>
      <div className="board-main">
        <nav className="crumbs" aria-label={t('guideUi.whereYouAre')}>
          {links.map(({ name, target }) => (
            <GuideLink key={name} locale={locale} target={target}>
              {name}
            </GuideLink>
          ))}
          {here === undefined ? null : <span aria-current="page">{here.name}</span>}
        </nav>
        <h1 className={cx(titleIsName && 'is-name')}>
          {titleIsName ? (
            <bdi>{title}</bdi>
          ) : split === undefined ? (
            title
          ) : (
            <>
              {split.first}
              <em>{split.last}</em>
              {split.tail}
            </>
          )}
        </h1>
        <p className="doc-summary">{summary}</p>
      </div>
    </header>
  );
}
