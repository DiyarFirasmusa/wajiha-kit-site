import { KitMark } from '@/shared/components/console/kit-mark';

interface SectionMarkProps {
  label: string;
  /** Which block of the kit's mark this part lights (0..3); leave it out to light all four. */
  part?: number;
  /** The part's number and how many there are ("2/5"); the opening part has none. */
  count?: { n: number; of: number };
}

/**
 * The line above each part's title: the kit's mark with this part's block lit, its number and its name. Going down
 * the page the mark is put together, one block at a time.
 */
export function SectionMark({ label, part, count }: SectionMarkProps) {
  return (
    <p className="text-muted mb-5 flex items-center gap-3 font-mono text-xs tracking-widest uppercase [&:lang(ar)]:font-sans [&:lang(ar)]:text-sm [&:lang(ar)]:tracking-normal">
      <KitMark className="size-7 shrink-0" lit={part} />
      {count && (
        <span className="text-amber font-mono" dir="ltr">
          {count.n}/{count.of}
        </span>
      )}
      <span>{label}</span>
    </p>
  );
}
