import type { ReactNode } from 'react';
import { KitMark } from '@/shared/components/icons';

interface FallbackBoardProps {
  /** The code in the board's top strip: "404", "500". */
  code: string;
  label: string;
  /** The h1 and the words under it. */
  children: ReactNode;
  /** The side column (a short list of places), or nothing. */
  side?: ReactNode;
  /** The bar under the board: a sentence and the one way on. */
  note: ReactNode;
  role?: 'alert';
}

/**
 * The board of the site's own pages, drawn empty: the top strip with the faded mark and the code, the main
 * block (orange edge), a side column of places (turquoise edge) and the note bar with the way on. The 404 and
 * the error page share it, inside the site's header and footer.
 */
export function FallbackBoard({ code, label, children, side, note, role }: FallbackBoardProps) {
  return (
    <div className="px-gutter py-12 md:py-16">
      <div role={role} className="mx-auto grid max-w-5xl gap-2 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <p className="border-accent/50 bg-console-bar flex items-center gap-3 rounded-md border px-4.5 py-2.5 font-mono text-xs tracking-wider uppercase lg:col-span-2">
          <KitMark className="chrome-mark-empty size-7" />
          <span dir="ltr" className="text-accent font-bold">
            {code}
          </span>
          <span className="text-text">{label}</span>
        </p>
        <div className="border-primary bg-console flex min-h-56 flex-col rounded-lg border p-4 lg:col-start-1 lg:row-start-2">
          {children}
        </div>
        {side === undefined ? null : (
          <div className="border-accent/70 bg-console rounded-lg border px-4.5 py-4 lg:col-start-2 lg:row-span-2 lg:row-start-2">
            {side}
          </div>
        )}
        <div className="border-accent/50 bg-console-bar text-text flex flex-wrap items-center justify-between gap-3 rounded-md border px-4.5 py-2.5 text-sm lg:col-start-1 lg:row-start-3">
          {note}
        </div>
      </div>
    </div>
  );
}
