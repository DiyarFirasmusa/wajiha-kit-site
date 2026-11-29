import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { TreeGroup, TreeGroupId } from '@/content/guide-types';
import type { Locale } from '@/shared/lib/i18n/languages';
import { cx } from '@/shared/utils/cx';
import { GuideLink } from './guide-link';
import { matchingLeaves } from './tree-filter';

interface DocsTreeProps {
  locale: Locale;
  groups: readonly TreeGroup[];
}

/**
 * Every page of the guide in groups, with a search. Beside the page on a wide screen; on a phone or a tablet it
 * is folded under one "All pages" button. The groups are folds that open on their own while you search.
 */
export function DocsTree({ locale, groups }: DocsTreeProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const listId = useId();
  const list = useRef<HTMLDivElement>(null);
  const found = matchingLeaves(groups, query);
  const isFiltering = found !== undefined;
  const names: Record<TreeGroupId, string> = {
    start: t('guideUi.treeStart'),
    advanced: t('guideUi.treeAdvanced'),
    skills: t('nav.skills'),
    agents: t('nav.agents'),
    rules: t('nav.rules'),
    checks: t('nav.checks'),
  };

  // The page being read is in view in the list, so moving between pages keeps your place in the tree.
  useEffect(() => {
    const frame = list.current;
    const current = frame?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!frame || !current || current.getClientRects().length === 0) {
      return;
    }
    const box = current.getBoundingClientRect();
    const view = frame.getBoundingClientRect();
    if (box.top < view.top || box.bottom > view.bottom) {
      frame.scrollTop += box.top - view.top - view.height / 3;
    }
  }, []);

  return (
    <div className="border-border lg:sticky lg:top-20 lg:w-72 lg:shrink-0 lg:self-start">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
        className="border-border text-text px-gutter flex min-h-12 w-full items-center justify-between border-b font-semibold lg:hidden"
      >
        {t('guideUi.allPages')}
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={cx('stroke-accent size-4 transition-transform', isOpen && 'rotate-180')}
        >
          <path d="M3 6l5 5 5-5" strokeWidth="1.75" fill="none" />
        </svg>
      </button>
      <div
        id={listId}
        ref={list}
        className={cx(
          'px-gutter py-4 lg:block lg:max-h-[calc(100dvh-5rem)] lg:overflow-y-auto lg:ps-6 lg:pe-4',
          !isOpen && 'hidden',
        )}
      >
        <label className="block lg:hidden">
          <span className="sr-only">{t('guideUi.treeSearch')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('guideUi.treeSearch')}
            autoComplete="off"
            className="border-input-border bg-surface text-text placeholder:text-faint min-h-11 w-full rounded-md border px-3 text-sm"
          />
        </label>
        <output className={cx('text-muted block pt-3 text-sm', found?.size !== 0 && 'sr-only')}>
          {found === undefined
            ? ''
            : found.size === 0
              ? t('guideUi.treeNone')
              : t('guideUi.treeFound', { total: found.size })}
        </output>
        <nav aria-label={t('nav.docs')} className="pt-3">
          {groups.map(({ id, leaves, open }) => {
            const shown = leaves.filter(({ key }) => found === undefined || found.has(key));
            if (shown.length === 0) {
              return null;
            }
            return (
              <details key={id} open={isFiltering || open} className="guide-fold group/tree py-0.5">
                <summary className="text-text flex min-h-10 cursor-pointer list-none items-center gap-2 px-2 text-sm font-semibold">
                  <svg
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                    className="stroke-faint icon-directional size-3 transition-transform group-open/tree:rotate-90"
                  >
                    <path d="M6 3l5 5-5 5" strokeWidth="2" fill="none" />
                  </svg>
                  {names[id]}
                  <span className="bg-text/15 rounded-pill px-2 text-xs font-normal">
                    {shown.length}
                  </span>
                </summary>
                <ul className="pb-2">
                  {shown.map(({ key, target, name, about, under }) => (
                    <li key={key}>
                      {under === undefined || isFiltering ? null : (
                        <small className="text-faint block px-3 pt-2.5 pb-0.5 text-xs">
                          {under}
                        </small>
                      )}
                      <GuideLink
                        locale={locale}
                        target={target}
                        className="text-muted hover:text-text aria-[current=page]:bg-primary/15 aria-[current=page]:text-text flex min-h-11 items-center rounded-md px-3 text-sm"
                      >
                        <bdi>{name}</bdi>
                      </GuideLink>
                      {isFiltering ? (
                        <span className="text-faint block px-3 pb-1.5 text-xs">{about}</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
