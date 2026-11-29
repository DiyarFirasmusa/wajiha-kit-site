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

// The live site's kind of each group: it gives the group its colour (data-kind in the guide CSS).
const KIND: Record<TreeGroupId, string> = {
  start: 'page',
  advanced: 'page',
  skills: 'skill',
  agents: 'agent',
  rules: 'rule',
  checks: 'hook',
};

/**
 * Every page of the guide in groups, with a search (.tree, as on the live site). Beside the page on a wide screen;
 * on a phone or a tablet it is folded under one "All pages" button. The groups are folds that open on their own
 * while you search.
 */
export function DocsTree({ locale, groups }: DocsTreeProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const listId = useId();
  const list = useRef<HTMLElement>(null);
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
    <div className={cx('tree', isFiltering && 'is-filtering')} data-open={isOpen ? '' : undefined}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
        className="tree-summary"
      >
        {t('guideUi.allPages')}
      </button>
      <div id={listId} className="tree-body">
        <label className="tree-search">
          <span className="sr-only">{t('guideUi.treeSearch')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('guideUi.treeSearch')}
            autoComplete="off"
          />
        </label>
        <output className={found?.size === 0 ? 'tree-none' : 'sr-only'}>
          {found === undefined
            ? ''
            : found.size === 0
              ? t('guideUi.treeNone')
              : t('guideUi.treeFound', { total: found.size })}
        </output>
        <nav ref={list} aria-label={t('nav.docs')}>
          {groups.map(({ id, leaves, open }) => {
            const shown = leaves.filter(({ key }) => found === undefined || found.has(key));
            if (shown.length === 0) {
              return null;
            }
            const isName = KIND[id] !== 'page';
            return (
              <details key={id} open={isFiltering || open} data-tree-group="" data-kind={KIND[id]}>
                <summary>
                  {names[id]} <span>{shown.length}</span>
                </summary>
                <ul>
                  {shown.map(({ key, target, name, about, under }) => (
                    <li key={key}>
                      {under === undefined || isFiltering ? null : <small>{under}</small>}
                      <GuideLink
                        locale={locale}
                        target={target}
                        className={isName ? 'is-name' : undefined}
                      >
                        <bdi>{name}</bdi>
                      </GuideLink>
                      <span className="leaf-about">{about}</span>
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
