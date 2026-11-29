import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';

/** One part of a page in "On this page": the id of its Block and its title. */
export interface TocItem {
  id: string;
  title: string;
}

interface OnThisPageProps {
  items: readonly TocItem[];
  /** The part being read (useActiveSection). */
  current: string | undefined;
  /** "rail": beside the page on a wide screen. "fold": one line under the head on a phone or a tablet. */
  variant: 'rail' | 'fold';
}

function TocList({ items, current }: Pick<OnThisPageProps, 'items' | 'current'>) {
  const at = items.findIndex(({ id }) => id === current);
  return (
    <ol className="guide-toc">
      {items.map(({ id, title }, index) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={id === current ? 'location' : undefined}
            data-passed={at >= 0 && index < at ? '' : undefined}
            className="text-faint hover:text-text aria-[current=location]:text-text block py-1.5 ps-6 text-sm"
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
  if (items.length < 2) {
    return null;
  }
  if (variant === 'fold') {
    return (
      <details className="guide-fold group/toc border-border bg-surface rounded-md border px-4 xl:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold">
          {t('guideUi.onThisPage')}
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="stroke-text size-4 transition-transform group-open/toc:rotate-180"
          >
            <path d="M3 6l5 5 5-5" strokeWidth="1.75" fill="none" />
          </svg>
        </summary>
        <div className="pb-3">
          <TocList items={items} current={current} />
        </div>
      </details>
    );
  }
  return (
    <nav
      aria-label={t('guideUi.onThisPage')}
      className={cx('sticky top-24 hidden w-60 shrink-0 self-start pt-10 xl:block')}
    >
      <p className="text-text mb-2 text-sm font-semibold">{t('guideUi.onThisPage')}</p>
      <TocList items={items} current={current} />
    </nav>
  );
}
