import { cx } from '@/shared/utils/cx';
import { SectionMark } from './section-mark';

/** How many numbered parts the home page has (the mark's "n/5"). */
const PART_COUNT = 5;

interface PartHeadProps {
  mark: string;
  /** Which block of the kit's mark this part lights. */
  part: number;
  n: number;
  title: string;
  lead: string;
  className?: string;
}

/** The head of a numbered part: its mark, its title (the part's h2) and one line under it. */
export function PartHead({ mark, part, n, title, lead, className }: PartHeadProps) {
  return (
    <div className={cx('home-rise mb-10 max-w-3xl', className)}>
      <SectionMark label={mark} part={part} count={{ n, of: PART_COUNT }} />
      <h2 className="text-text text-3xl font-bold">{title}</h2>
      <p className="text-muted mt-4 text-lg">{lead}</p>
    </div>
  );
}
