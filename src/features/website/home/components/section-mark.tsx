import { KitMark } from '@/shared/components/console/kit-mark';

interface SectionMarkProps {
  label: string;
  /** Which block of the kit's mark this part lights (0..3); leave it out to light all four. */
  part?: number;
  /** The part's number and how many there are ("2/5"). */
  n: number;
  of: number;
}

/**
 * The line above each part's title (the live site's SectionMark, `.eyebrow`): the kit's mark with this part's block
 * lit, its number and its name. Going down the page the mark is put together, one block at a time.
 */
export function SectionMark({ label, part, n, of }: SectionMarkProps) {
  return (
    <p className="eyebrow">
      <KitMark lit={part} size={26} />
      <span className="eyebrow-count" dir="ltr">
        {n}/{of}
      </span>
      <span className="eyebrow-label">{label}</span>
    </p>
  );
}
