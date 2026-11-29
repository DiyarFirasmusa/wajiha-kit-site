import type { ReactNode } from 'react';
import { chatWords } from '../content/home9/chat.ts';
import type { Locale } from '../content/types.ts';
import { cx } from './util.ts';
import { WjBox } from './WjBox.tsx';
import { WjHead } from './WjHead.tsx';

/** The opening chat window: it plays the first run by itself (client/life.ts). */
export function ChatWindow({
  locale,
  label,
  live = false,
  children,
}: {
  locale: Locale;
  label: string;
  live?: boolean;
  children?: ReactNode;
}) {
  return (
    <figure
      className={cx('chat', live && 'live')}
      aria-label={label}
      data-live={live ? '' : undefined}
      data-tilt={live ? '' : undefined}
    >
      <WjHead locale={locale} />
      {live && (
        <>
          <p className="sr-only">{chatWords.summary[locale]}</p>
          <button
            type="button"
            className="chat-pause"
            aria-pressed="false"
            aria-label={chatWords.pause[locale]}
            data-pause=""
            hidden
          >
            <i aria-hidden="true" />
          </button>
        </>
      )}
      <div className="chat-body" data-body="" aria-hidden={live ? 'true' : undefined}>
        {children}
        <p className="chat-status" data-status="" hidden aria-hidden="true">
          <i className="ce-spark is-busy">✻</i>
          <span className="cs-think">{chatWords.working[locale]}</span>
          <b className="cs-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </b>
        </p>
      </div>
      <WjBox locale={locale} live={live} />
    </figure>
  );
}
