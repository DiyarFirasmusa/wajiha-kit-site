import { cx } from '@/shared/utils/cx';

/** The kit's four blocks and their colour classes (home.css: mk-ivory, mk-accent, mk-turq; mk-dim when unlit). */
export const KIT_BLOCKS = [
  { x: 5, y: 5, w: 54, h: 12, fill: 'mk-ivory' },
  { x: 5, y: 21, w: 36, h: 20, fill: 'mk-accent' },
  { x: 45, y: 21, w: 14, h: 38, fill: 'mk-turq' },
  { x: 5, y: 45, w: 36, h: 14, fill: 'mk-ivory' },
] as const;

interface KitMarkProps {
  className?: string;
  /** Which block is lit; the others stay dim. Leave it out to light all four. */
  lit?: number;
  /** The live site drew the part marks at 26px; the console's mark is sized by its CSS. */
  size?: number;
}

/** The kit's mark in its colours. Decoration: the name beside it carries the meaning. */
export function KitMark({ className, lit, size }: KitMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      {KIT_BLOCKS.map((block, index) => (
        <rect
          key={`${String(block.x)}-${String(block.y)}`}
          x={block.x}
          y={block.y}
          width={block.w}
          height={block.h}
          rx="4"
          className={cx(lit === undefined || lit === index ? block.fill : 'mk-dim')}
        />
      ))}
    </svg>
  );
}
