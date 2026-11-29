import type { ReactNode } from 'react';

interface FoldProps {
  /** The line you click: plain words, or (as the live site's file folds) a <span> beside a file name. */
  label: ReactNode;
  /** A file name shown at the end of the line (SKILL.md). */
  name?: string;
  open?: boolean;
  children: ReactNode;
}

/** A folded part of a page (.fold): one line that opens on a click, with a plus that turns into a minus. */
export function Fold({ label, name, open, children }: FoldProps) {
  return (
    <details open={open} className="fold">
      <summary>
        {label}
        {name === undefined ? null : <code dir="ltr">{name}</code>}
      </summary>
      {children}
    </details>
  );
}

/** The folds of a block, one under the other (.folds). */
export function Folds({ children }: { children: ReactNode }) {
  return <div className="folds">{children}</div>;
}
