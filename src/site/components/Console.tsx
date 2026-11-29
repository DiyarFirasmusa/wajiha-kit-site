import type { ReactNode } from 'react';
import { wajihaConsole as w, type Change } from '../content/home9/console.ts';
import type { Locale } from '../content/types.ts';
import { cx, v } from './util.ts';
import { WjBox } from './WjBox.tsx';
import { WjHead } from './WjHead.tsx';

const tone = { '+': 'is-add', '~': 'is-edit', '✓': 'is-ok', '✕': 'is-bad' } as const;

/** The one console every part of the home page is drawn in: header, your message, the changes, the picture, the box. */
export function Console({
  locale,
  ask,
  say,
  changes,
  failed = false,
  className,
  children,
}: {
  locale: Locale;
  ask?: string;
  say?: string;
  changes?: Change[] | undefined;
  failed?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cx('chat', 'console', className)} aria-hidden="true">
      <WjHead locale={locale} failed={failed} />
      <div className="console-body">
        {ask && (
          <p className="ce-user console-ask" dir="auto">
            {ask}
          </p>
        )}
        {say && (
          <p className="console-say">
            <span>{say}</span>
          </p>
        )}
        {changes && (
          <p className="wj-changes">
            <small>{w.changes[locale]}</small>
            {changes.map(({ mark, text, add, del, peek }, i) => (
              <span
                key={i}
                className={cx(tone[mark], peek && 'has-peek')}
                style={v({ '--i': i })}
                dir="ltr"
              >
                <b>{mark}</b>
                {text}
                {add !== undefined && <em className="wj-add">+{add}</em>}
                {del !== undefined && <em className="wj-del">−{del}</em>}
                {peek && (
                  <code className="wj-peek">
                    {peek.map((line, k) => (
                      <span
                        key={k}
                        className={cx(
                          line.startsWith('+') && 'is-add',
                          line.startsWith('-') && 'is-del',
                        )}
                      >
                        {line}
                      </span>
                    ))}
                  </code>
                )}
              </span>
            ))}
          </p>
        )}
        <div className="console-show">{children}</div>
      </div>
      <WjBox locale={locale} />
    </div>
  );
}
