import type { ConsoleLabels } from './types';

interface ConsoleBoxProps {
  labels: ConsoleLabels;
  /** Words being typed into the box; the placeholder shows while it is empty. */
  typed?: string;
}

/** The box at the bottom of every console: where you write, what is promised, and the send button. */
export function ConsoleBox({ labels, typed = '' }: ConsoleBoxProps) {
  return (
    <div
      className="border-border bg-surface-sunken m-3 mt-1 rounded-md border p-3"
      aria-hidden="true"
    >
      <p className="mb-2 flex min-h-6 items-center text-sm">
        {typed === '' ? (
          <span className="text-faint">{labels.write}</span>
        ) : (
          <span className="text-text" dir="auto">
            {typed}
          </span>
        )}
        <b className="console-caret bg-text ms-0.5 inline-block h-4 w-0.5" />
      </p>
      <p className="flex items-center justify-between gap-3">
        <span className="text-faint inline-flex items-center gap-1.5 text-xs">
          <span className="text-accent">✓</span>
          {labels.checks}
        </span>
        <span className="bg-accent text-bg inline-flex items-center gap-1.5 rounded-sm px-3.5 py-1 text-xs font-bold">
          {labels.send} <span className="icon-directional">↵</span>
        </span>
      </p>
    </div>
  );
}
