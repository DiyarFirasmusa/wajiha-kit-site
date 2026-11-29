import type { ConsoleLabels } from './types';

interface ConsoleBoxProps {
  labels: ConsoleLabels;
  /** The opening console types into its box: the typed words show after the placeholder (CSS hides it). */
  live?: boolean;
  typed?: string;
  /** While a message is being typed (CSS: the placeholder goes, the caret follows the words). */
  typing?: boolean;
}

/** The box at the bottom of every console (the live site's WjBox): where you write, what is promised, Send. */
export function ConsoleBox({ labels, live = false, typed = '', typing = false }: ConsoleBoxProps) {
  return (
    <div
      className={typing ? 'chat-input wj-box is-typing' : 'chat-input wj-box'}
      aria-hidden="true"
    >
      <p className="chat-field">
        <span className="chat-placeholder">{labels.write}</span>
        {live && (
          <span className="chat-typed" dir="auto">
            {typed}
          </span>
        )}
        <b className="caret" />
      </p>
      <p className="wj-tools">
        <span className="wj-check">
          <i>✓</i>
          {labels.checks}
        </span>
        <span className="wj-send">
          {labels.send} <i>↵</i>
        </span>
      </p>
    </div>
  );
}
