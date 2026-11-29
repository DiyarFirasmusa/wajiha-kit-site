import { cx } from '@/shared/utils/cx';

// The kit's four-block mark, as on the home page: rules the top bar, skills the orange block, specialists the
// turquoise column, checks the bottom bar.
const BLOCKS = [
  { x: 5, y: 5, width: 54, height: 12, fill: 'fill-text' },
  { x: 5, y: 21, width: 36, height: 20, fill: 'fill-primary' },
  { x: 45, y: 21, width: 14, height: 38, fill: 'fill-accent' },
  { x: 5, y: 45, width: 36, height: 14, fill: 'fill-text' },
] as const;

export type MarkBlock = 0 | 1 | 2 | 3;

/** The mark with one block lit (a kind's pages) or all four (every other page). Decoration only. */
export function GuideMark({ lit, className }: { lit?: MarkBlock; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cx('size-7 shrink-0', className)}>
      {BLOCKS.map(({ fill, ...block }, index) => (
        <rect
          key={fill + String(block.y) + String(block.x)}
          {...block}
          rx="4"
          className={lit === undefined || lit === index ? fill : 'fill-text/25'}
        />
      ))}
    </svg>
  );
}
