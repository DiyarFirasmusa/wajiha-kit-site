import { cx } from '@/shared/utils/cx';
import type { ConsoleChange } from './types';

const TONE = { '+': 'is-add', '~': 'is-edit', '✓': 'is-ok', '✕': 'is-bad' } as const;

interface ConsoleChangesProps {
  label: string;
  changes: readonly ConsoleChange[];
}

/** What the run changed: files added and edited, checks passed or failed. A change with a diff opens it on hover. */
export function ConsoleChanges({ label, changes }: ConsoleChangesProps) {
  return (
    <p className="wj-changes">
      <small>{label}</small>
      {changes.map(({ mark, text, add, del, peek }) => (
        <span key={mark + text} className={cx(TONE[mark], peek && 'has-peek')} dir="ltr">
          <b>{mark}</b>
          {text}
          {add !== undefined && <em className="wj-add">+{add}</em>}
          {del !== undefined && <em className="wj-del">−{del}</em>}
          {peek && (
            <code className="wj-peek">
              {peek.map((line) => (
                <span
                  key={line}
                  className={cx(line.startsWith('+') && 'is-add', line.startsWith('-') && 'is-del')}
                >
                  {line}
                </span>
              ))}
            </code>
          )}
        </span>
      ))}
    </p>
  );
}
