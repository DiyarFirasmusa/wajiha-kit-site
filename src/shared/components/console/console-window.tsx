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
  live?: boolean;
  className?: string;
  /** The picture the run produced (a browser window, a pane). */
  children?: ReactNode;
}

/**
 * The one console every part of the home page is drawn in (the live site's Console): header, your message, the
 * changes, the picture, the box. It is a drawing, so it is hidden from assistive technology unless `live`.
 */
export function ConsoleWindow({
  labels,
  project,
  branch,
  ask,
  changes,
  failed = false,
  live = false,
  className,
  children,
}: ConsoleWindowProps) {
  return (
    <div className={cx('chat console', className)} aria-hidden={live ? undefined : 'true'}>
      <ConsoleHead labels={labels} project={project} branch={branch} failed={failed} />
      <div className="console-body">
        {ask !== undefined && (
          <p className="ce-user console-ask" dir="auto">
            {ask}
          </p>
        )}
        {changes && <ConsoleChanges label={labels.changes} changes={changes} />}
        <div className="console-show">{children}</div>
      </div>
      <ConsoleBox labels={labels} />
    </div>
  );
}
