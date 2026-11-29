import { cx } from '@/shared/utils/cx';

/** The kit's four blocks, in the order the home page builds them up. */
export const KIT_BLOCKS = [
  { x: 5, y: 5, w: 54, h: 12, fill: 'fill-text' },
  { x: 5, y: 21, w: 36, h: 20, fill: 'fill-primary' },
  { x: 45, y: 21, w: 14, h: 38, fill: 'fill-accent' },
  { x: 5, y: 45, w: 36, h: 14, fill: 'fill-text' },
] as const;

interface KitMarkProps {
  className?: string;
  /** Which block is lit; the others stay dim. Leave it out to light all four. */
  lit?: number;
}

/** The kit's mark in its colours. Decoration: the name beside it carries the meaning. */
export function KitMark({ className, lit }: KitMarkProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {KIT_BLOCKS.map((block, index) => (
        <rect
          key={block.fill + String(block.x) + String(block.y)}
          x={block.x}
          y={block.y}
          width={block.w}
          height={block.h}
          rx="4"
          className={cx(
            'transition-opacity duration-300',
            lit === undefined || lit === index ? block.fill : 'fill-text opacity-30',
          )}
        />
      ))}
    </svg>
  );
}
