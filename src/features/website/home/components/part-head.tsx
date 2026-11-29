import { cx } from '@/shared/utils/cx';
import { SectionMark } from './section-mark';

/** How many numbered parts the home page has (the mark's "n/5"). */
export const PART_COUNT = 5;

interface PartHeadProps {
  mark: string;
  /** Which block of the kit's mark this part lights. */
  part: number;
  n: number;
  title: string;
  lead: string;
  className?: string;
}

/** The head of a numbered part (`.section-head`): its mark, its title (the part's h2) and one line under it. */
export function PartHead({ mark, part, n, title, lead, className }: PartHeadProps) {
  return (
    <div className={cx('column section-head', className)}>
      <SectionMark label={mark} part={part} n={n} of={PART_COUNT} />
      <h2>{title}</h2>
      <p>{lead}</p>
    </div>
  );
}
