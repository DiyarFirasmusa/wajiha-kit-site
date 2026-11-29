import type { ReactNode } from 'react';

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
 * The live site's empty board (its 404.astro), drawn by chrome.css with the old class names: the top strip with
 * the faded mark and the code, the main block (orange edge), a side column of places (turquoise edge) and the
 * note bar with the way on. The 404 and the error page share it, inside the site's header and footer.
 */
export function FallbackBoard({ code, label, children, side, note, role }: FallbackBoardProps) {
  return (
    <div className="missing">
      <div role={role} className="board tone-ink side-ink missing-board">
        <p className="board-top">
          <svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true" focusable="false">
            <rect x="5" y="5" width="54" height="12" rx="4" />
            <rect x="5" y="21" width="36" height="20" rx="4" />
            <rect x="45" y="21" width="14" height="38" rx="4" />
            <rect x="5" y="45" width="36" height="14" rx="4" />
          </svg>
          <span className="board-count" dir="ltr">
            {code}
          </span>
          <span>{label}</span>
        </p>
        <div className="board-main">{children}</div>
        {side === undefined ? null : <div className="board-side">{side}</div>}
        <div className="board-note">{note}</div>
      </div>
    </div>
  );
}
