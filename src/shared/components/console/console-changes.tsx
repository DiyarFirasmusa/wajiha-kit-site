import { cx } from '@/shared/utils/cx';
import type { ConsoleChange } from './types';

const TONE = {
  '+': 'text-accent',
  '~': 'text-amber',
  '✓': 'text-accent',
  '✕': 'text-danger',
} as const;

interface ConsoleChangesProps {
  label: string;
  changes: readonly ConsoleChange[];
}

/** What the run changed: files added and edited, checks passed or failed. A change with a diff opens it on hover. */
export function ConsoleChanges({ label, changes }: ConsoleChangesProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
      <small className="text-faint me-1 font-sans">{label}</small>
      {changes.map(({ mark, text, add, del, peek }) => (
        <span
          key={mark + text}
          className={cx(
            'group relative inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-sunken px-2 py-0.5 text-muted',
            mark === '✕' && 'border-danger/50',
          )}
          dir="ltr"
        >
          <b className={TONE[mark]}>{mark}</b>
          {text}
          {add !== undefined && <em className="text-accent not-italic">+{add}</em>}
          {del !== undefined && <em className="text-danger not-italic">−{del}</em>}
          {peek && (
            <code className="border-border bg-surface shadow-card absolute start-0 top-full z-10 mt-1 hidden w-max max-w-80 flex-col rounded-sm border p-2 group-hover:flex">
              {peek.map((line) => (
                <span
                  key={line}
                  className={cx(
                    'whitespace-pre',
                    line.startsWith('+') && 'text-accent',
                    line.startsWith('-') && 'text-danger',
                  )}
                >
                  {line}
                </span>
              ))}
            </code>
          )}
        </span>
      ))}
    </div>
  );
}
