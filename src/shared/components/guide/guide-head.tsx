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

/** The head of a guide page: the trail with the mark, then a board with the one h1 and the summary. */
export function GuideHead({ locale, frame, lit, tone }: GuideHeadProps) {
  const { t } = useTranslation();
  const { trail, sectionName, title, titleIsName, summary } = frame;
  // An entry's own name is the h1, so its trail stops at its section; a topic page's trail ends with itself.
  const above = titleIsName ? trail.slice(0, -1) : trail;
  const split = titleIsName ? undefined : splitLastWord(title);
  return (
    <header className="space-y-3">
      <nav
        aria-label={t('guideUi.whereYouAre')}
        className="border-accent/50 bg-surface flex items-center gap-3 rounded-md border px-4"
      >
        <GuideMark lit={lit} />
        {above.length <= 1 ? (
          <p className="text-text flex min-h-11 items-center font-mono text-xs tracking-wider uppercase">
            {sectionName}
          </p>
        ) : (
          <ol className="flex flex-wrap items-center gap-x-2 font-mono text-xs tracking-wider uppercase">
            {above.map(({ name, target }) => (
              <li
                key={name}
                className="not-first:before:text-faint flex items-center gap-2 not-first:before:content-['/']"
              >
                <GuideLink
                  locale={locale}
                  target={target}
                  className="text-text inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {name}
                </GuideLink>
              </li>
            ))}
          </ol>
        )}
      </nav>
      <div className="border-primary bg-surface rounded-lg border p-6 sm:p-9">
        <h1
          className={cx(
            'text-text text-3xl font-semibold tracking-tight',
            titleIsName && 'break-words',
          )}
        >
          {titleIsName ? (
            <bdi>{title}</bdi>
          ) : split === undefined ? (
            title
          ) : (
            <>
              {split.first}
              <em
                className={cx(
                  'border-b-2 not-italic',
                  tone === 'orange' ? 'text-amber border-primary' : 'border-text',
                )}
              >
                {split.last}
              </em>
              {split.tail}
            </>
          )}
        </h1>
        <p className="text-muted mt-3 max-w-prose text-lg">{summary}</p>
      </div>
    </header>
  );
}
