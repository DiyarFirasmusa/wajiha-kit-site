import type { ReactNode } from 'react';

interface FoldProps {
  label: string;
  /** A file name shown at the end of the line (SKILL.md). */
  name?: string;
  open?: boolean;
  children: ReactNode;
}

/** A folded part of a page: one line that opens on a click, with a plus that turns into a cross. */
export function Fold({ label, name, open, children }: FoldProps) {
  return (
    <details open={open} className="guide-fold group/fold border-border border-b">
      <summary className="flex min-h-13 cursor-pointer list-none items-center gap-3 py-3 font-semibold">
        <span className="flex-1">{label}</span>
        {name === undefined ? null : (
          <code dir="ltr" className="text-faint font-mono text-xs font-normal break-all">
            {name}
          </code>
        )}
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="stroke-accent size-4 shrink-0 transition-transform group-open/fold:rotate-45"
        >
          <path d="M8 2v12M2 8h12" strokeWidth="1.75" fill="none" />
        </svg>
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  );
}
