import { cx } from '@/shared/utils/cx';

const KINDS = {
  /** Steps in order, numbered in a square (turquoise, or orange with tone "act"). */
  numbered: 'guide-numbered space-y-4',
  /** What you get: a turquoise tick. */
  ticks: 'guide-ticks',
  /** What it will not do, or refuses: a dash. */
  crosses: 'guide-crosses',
  /** Plain points: a dot. */
  dots: 'guide-dots',
} as const;

interface MarkedListProps {
  kind: keyof typeof KINDS;
  /** Each item's text; the text is its key, so the items of one list are unique. */
  items: readonly string[];
  tone?: 'act';
  className?: string;
}

/** A list of short lines with the guide's marks. */
export function MarkedList({ kind, items, tone, className }: MarkedListProps) {
  const List = kind === 'numbered' ? 'ol' : 'ul';
  return (
    <List data-tone={tone} className={cx(KINDS[kind], className)}>
      {items.map((item) => (
        <li key={item} className={cx('max-w-prose', kind !== 'numbered' && 'py-1.5')}>
          {item}
        </li>
      ))}
    </List>
  );
}
