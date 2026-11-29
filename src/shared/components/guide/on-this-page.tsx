import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

/** One part of a page in "On this page": the id of its Block and its title. */
export interface TocItem {
  id: string;
  title: string;
}

interface OnThisPageProps {
  items: readonly TocItem[];
  /** The part being read (useActiveSection). */
  current: string | undefined;
  /** "rail": beside the page on a wide screen (.toc). "fold": one line under the head on a phone or a tablet (.toc-mini). */
  variant: 'rail' | 'fold';
}

function TocList({
  items,
  current,
  onFollow,
}: Pick<OnThisPageProps, 'items' | 'current'> & { onFollow?: () => void }) {
  const at = items.findIndex(({ id }) => id === current);
  return (
    <ol>
      {items.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={id === current ? 'location' : undefined}
            data-passed={at >= 0 && index < at ? '' : undefined}
            onClick={onFollow}
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** The parts of a guide page, with the one being read lit. A page with fewer than two parts shows none. */
export function OnThisPage({ items, current, variant }: OnThisPageProps) {
  const { t } = useTranslation();
  const rail = useRef<HTMLElement>(null);
  const fold = useRef<HTMLDetailsElement>(null);
  const at = items.findIndex(({ id }) => id === current);

  // How far down the list the reader is: the line beside the list fills to there (--reached, from the CSSOM: the CSP
  // allows no style attribute).
  useEffect(() => {
    rail.current?.style.setProperty('--reached', String((Math.max(at, 0) + 0.5) / items.length));
  }, [at, items.length]);

  if (items.length < 2) {
    return null;
  }
  if (variant === 'fold') {
    return (
      <details ref={fold} className="toc-mini">
        <summary>{t('guideUi.onThisPage')}</summary>
        {/* A jump closes the fold, so the part you chose is not hidden under it. */}
        <TocList
          items={items}
          current={current}
          onFollow={() => {
            if (fold.current) {
              fold.current.open = false;
            }
          }}
        />
      </details>
    );
  }
  return (
    <aside ref={rail} className="toc" aria-label={t('guideUi.onThisPage')}>
      <p>{t('guideUi.onThisPage')}</p>
      <TocList items={items} current={current} />
    </aside>
  );
}
