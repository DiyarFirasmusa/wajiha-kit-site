import { cx } from '@/shared/utils/cx';

// The live site's list classes. The colour of a numbered list comes from its Block's tone (data-tone on the section).
const KINDS = {
  /** Steps in order, numbered in a square. */
  numbered: 'numbered',
  /** What you get: a turquoise tick. */
  ticks: 'ticks',
  /** What it will not do, or refuses: a dash. */
  crosses: 'crosses',
  /** Plain points. */
  dots: 'plain',
} as const;

interface MarkedListProps {
  kind: keyof typeof KINDS;
  /** Each item's text; the text is its key, so the items of one list are unique. */
  items: readonly string[];
  className?: string;
}

/** A list of short lines with the guide's marks. */
export function MarkedList({ kind, items, className }: MarkedListProps) {
  const List = kind === 'numbered' ? 'ol' : 'ul';
  return (
    <List className={cx(KINDS[kind], className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  );
}
