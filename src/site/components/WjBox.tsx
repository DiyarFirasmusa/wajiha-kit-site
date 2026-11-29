import { wajihaConsole as w } from '../content/home9/console.ts';
import type { Locale } from '../content/types.ts';

/** Wajiha's own box at the bottom of every console: where you write, what is promised, and the send button. */
export function WjBox({ locale, live = false }: { locale: Locale; live?: boolean }) {
  return (
    <div className="chat-input wj-box" aria-hidden="true" data-box={live ? '' : undefined}>
      <p className="chat-field">
        <span className="chat-placeholder">{w.write[locale]}</span>
        {live && <span className="chat-typed" data-input="" dir="auto" />}
        <b className="caret" />
      </p>
      <p className="wj-tools">
        <span className="wj-check">
          <i>✓</i>
          {w.checks[locale]}
        </span>
        <span className="wj-send">
          {w.send[locale]} <i>↵</i>
        </span>
      </p>
    </div>
  );
}
