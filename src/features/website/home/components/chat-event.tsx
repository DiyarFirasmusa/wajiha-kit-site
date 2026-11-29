import { cx } from '@/shared/utils/cx';
import type { RunEvent } from '../hooks/run-frames';
import { ChatReady, ChatVisual } from './chat-visual';

interface ChatEventProps {
  event: RunEvent;
  /** The run's classes for this step (the live site's life.ts): is-in once shown, is-picked once answered. */
  state: string;
}

/** One step of the opening run (the live site's ChatEvent): your message, Claude's line, a tool, a question, a card. */
export function ChatEvent({ event, state }: ChatEventProps) {
  switch (event.kind) {
    case 'user':
      return (
        <div className={cx('ce ce-user', state)} data-ev="user">
          <p className={cx(event.command && 'is-command')} dir={event.command ? 'ltr' : 'auto'}>
            {event.text}
          </p>
        </div>
      );
    case 'claude':
      return (
        <div className={cx('ce ce-claude', state)} data-ev="claude">
          <i className="ce-spark" aria-hidden="true">
            ✻
          </i>
          <p>
            {event.text.split(' ').map((word, index) => (
              <span key={`${String(index)}-${word}`} className="ce-w">
                {`${word} `}
              </span>
            ))}
          </p>
        </div>
      );
    case 'tool':
      return (
        <div className={cx('ce ce-tool is-ok', state)} data-ev="tool">
          <i className="ce-tool-icon" aria-hidden="true">
            ✓
          </i>
          <p>
            {event.text}
            {event.run !== undefined && (
              <code className="ce-run" dir="ltr">
                <span>$ {event.run}</span>
                {event.out !== undefined && <span className="ce-out">{event.out}</span>}
              </code>
            )}
          </p>
          <i className="ce-chevron" aria-hidden="true">
            ›
          </i>
        </div>
      );
    case 'ask':
      return (
        <div className={cx('ce ce-ask', state)} data-ev="ask">
          <p className="ce-question">{event.question}</p>
          <ol>
            {event.options.map((option, index) => (
              <li key={option} className={cx(index === event.picked && 'is-pick')}>
                <span className="ce-key" dir="ltr">
                  {index + 1}
                </span>
                <span>{option}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'visual':
      return <ChatVisual show={event.show} className={state} />;
    case 'ready':
      return <ChatReady title={event.title} text={event.text} className={state} />;
    default:
      return null;
  }
}
