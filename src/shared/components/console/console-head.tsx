import { useEffect, useRef } from 'react';
import { cx } from '@/shared/utils/cx';
import { KitMark } from './kit-mark';
import type { ConsoleLabels, ConsoleState } from './types';

interface ConsoleHeadProps {
  labels: ConsoleLabels;
  project: string;
  branch: string;
  state?: ConsoleState;
  /** A console that is Claude's alone shows Claude's spark and name, not the kit's. */
  alone?: boolean;
  /** "3/15": which step of how many, while a run plays. */
  step?: string;
  /** "0:12": how long the run has been working. */
  clock?: string;
  /** 0..1: how far the run is; drawn as a line under the header. */
  progress?: number;
  /** Room kept at the end for a button the caller lays over the header (the opening console's pause). */
  endGap?: boolean;
}

/** Wajiha's console header: the kit's mark and name, the project and branch, and its state. */
export function ConsoleHead({
  labels,
  project,
  branch,
  state = 'ready',
  alone = false,
  step,
  clock,
  progress,
  endGap = false,
}: ConsoleHeadProps) {
  const line = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    // A run-time value for CSS goes through CSSOM: the CSP refuses style attributes.
    line.current?.style.setProperty('--console-progress', String(progress ?? 0));
  }, [progress]);

  return (
    <div className="border-border bg-surface-sunken text-faint relative flex min-h-12 items-center gap-3.5 border-b px-4 py-2">
      {alone ? (
        <span className="text-text inline-flex items-center gap-2 text-sm">
          <span className="text-amber" aria-hidden="true">
            ✻
          </span>
          <b className="font-bold">{labels.alone}</b>
        </span>
      ) : (
        <span className="text-text inline-flex items-center gap-2 text-sm">
          <KitMark className="size-5" />
          <b className="font-bold">{labels.name}</b>
        </span>
      )}
      <span
        className="border-border hidden rounded-sm border px-2.5 py-0.5 font-mono text-xs sm:inline"
        dir="ltr"
      >
        {project} <span className="opacity-60">/</span> {branch}
      </span>
      {(step !== undefined || clock !== undefined) && (
        <span className="hidden gap-2 font-mono text-xs tabular-nums md:inline-flex" dir="ltr">
          <b className="font-medium">{step}</b>
          <span>{clock}</span>
        </span>
      )}
      <span
        className={cx(
          'ms-auto inline-flex items-center gap-1.5 text-xs',
          state === 'failed' ? 'text-danger' : 'text-turquoise-soft',
          endGap && 'me-10',
        )}
      >
        <i
          className={cx(
            'console-beat inline-block size-2 rounded-xs',
            state === 'failed' ? 'bg-danger' : 'bg-accent',
          )}
          aria-hidden="true"
        />
        {state === 'failed' && labels.failed}
        {state === 'working' && labels.working}
        {state === 'ready' && labels.ready}
      </span>
      {progress !== undefined && (
        <span ref={line} className="console-progress" aria-hidden="true" />
      )}
    </div>
  );
}
