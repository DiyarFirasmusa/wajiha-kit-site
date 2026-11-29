import type { ReactNode } from 'react';
import { cx } from '@/shared/utils/cx';
import { ConsoleBox } from './console-box';
import { ConsoleChanges } from './console-changes';
import { ConsoleHead } from './console-head';
import type { ConsoleChange, ConsoleLabels } from './types';

interface ConsoleWindowProps {
  labels: ConsoleLabels;
  project: string;
  branch: string;
  /** Your message, shown as a bubble at the top. */
  ask?: string;
  changes?: readonly ConsoleChange[];
  /** A run that failed: the console is Claude's alone and its state says so. */
  failed?: boolean;
  className?: string;
  /** The picture the run produced (a browser window, a pane). */
  children?: ReactNode;
}

/**
 * The one console every picture is drawn in: header, your message, the changes, the picture, the box.
 * It is a drawing, so it is hidden from assistive technology: the words beside it carry the meaning.
 */
export function ConsoleWindow({
  labels,
  project,
  branch,
  ask,
  changes,
  failed = false,
  className,
  children,
}: ConsoleWindowProps) {
  return (
    <div
      className={cx(
        'flex flex-col overflow-hidden rounded-lg border border-border bg-surface text-start shadow-card',
        className,
      )}
      aria-hidden="true"
    >
      <ConsoleHead
        labels={labels}
        project={project}
        branch={branch}
        state={failed ? 'failed' : 'ready'}
        alone={failed}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-3.5 px-5 pt-5 pb-3">
        {ask !== undefined && (
          <p
            className="bg-surface-sunken text-text ms-auto max-w-5/6 rounded-md px-3.5 py-2 text-sm"
            dir="auto"
          >
            {ask}
          </p>
        )}
        {changes && <ConsoleChanges label={labels.changes} changes={changes} />}
        {children !== undefined && <div className="min-w-0">{children}</div>}
      </div>
      <ConsoleBox labels={labels} />
    </div>
  );
}
