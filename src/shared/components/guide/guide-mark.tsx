import { cx } from '@/shared/utils/cx';

// The kit's four-block mark, as on the home page: rules the top bar, skills the orange block, specialists the
// turquoise column, checks the bottom bar. Each block keeps its logo colour (.b0 to .b3 in the guide CSS).
const BLOCKS = [
  { x: 5, y: 5, width: 54, height: 12 },
  { x: 5, y: 21, width: 36, height: 20 },
  { x: 45, y: 21, width: 14, height: 38 },
  { x: 5, y: 45, width: 36, height: 14 },
] as const;

export type MarkBlock = 0 | 1 | 2 | 3;

/** The mark with one block lit (a kind's pages) or all four (every other page). Decoration only. */
export function GuideMark({ lit, size = 28 }: { lit?: MarkBlock; size?: number }) {
  return (
    <svg className="doc-mark" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      {BLOCKS.map((block, index) => (
        <rect
          key={`${String(block.x)}-${String(block.y)}`}
          {...block}
          rx="4"
          className={cx(`b${String(index)}`, lit !== undefined && lit !== index && 'dim')}
        />
      ))}
    </svg>
  );
}
