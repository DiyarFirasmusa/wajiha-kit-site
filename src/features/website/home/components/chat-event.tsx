import { useTranslation } from 'react-i18next';
import { cx } from '@/shared/utils/cx';
import type { RunEvent } from '../hooks/run-frames';
import { ChatVisual } from './chat-visual';

interface ChatEventProps {
  event: RunEvent;
  /** A question's answer shows as picked. */
  picked: boolean;
}

/** One step of the opening run: your message, Claude's line, a tool, a question, a card Claude draws. */
export function ChatEvent({ event, picked }: ChatEventProps) {
  const { t } = useTranslation();
  switch (event.kind) {
    case 'user':
      return (
        <p
          className="bg-surface-sunken text-text ms-auto max-w-5/6 rounded-md px-3.5 py-2 text-sm"
          dir="auto"
        >
          {event.text}
        </p>
      );
    case 'claude':
      return (
        <p className="text-text flex gap-2.5 text-sm">
          <span className="text-amber" aria-hidden="true">
            ✻
          </span>
          <span>{event.text}</span>
        </p>
      );
    case 'tool':
      return (
        <div className="border-border text-muted flex items-start gap-2.5 rounded-md border px-3 py-2 text-sm">
          <span className="text-accent">✓</span>
          <p className="flex min-w-0 flex-1 flex-col gap-1.5">
            {event.text}
            {event.run !== undefined && (
              <code
                className="bg-surface-sunken text-faint flex flex-col overflow-hidden rounded-sm px-2.5 py-1.5 font-mono text-xs"
                dir="ltr"
              >
                <span className="truncate">$ {event.run}</span>
                {event.out !== undefined && <span className="text-accent">{event.out}</span>}
              </code>
            )}
          </p>
          <span className="text-faint icon-directional">›</span>
        </div>
      );
    case 'ask':
      return (
        <div className="border-border rounded-md border p-3">
          <p className="text-text mb-2 text-sm font-semibold">{event.question}</p>
          <ol className="flex flex-col gap-1.5">
            {event.options.map((option, index) => (
              <li
                key={option}
                className={cx(
                  'flex items-center gap-2.5 rounded-sm border px-2.5 py-1.5 text-sm transition-colors duration-300',
                  picked && index === event.picked
                    ? 'border-accent bg-accent-soft text-text'
                    : 'border-transparent text-muted',
                )}
              >
                <span
                  className="border-border grid size-5 place-items-center rounded-xs border font-mono text-xs"
                  dir="ltr"
                >
                  {index + 1}
                </span>
                <span>{option}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'visual':
      return <ChatVisual show={event.show} />;
    case 'ready':
      return (
        <ChatVisual
          show="ready"
          title={event.title}
          text={event.text}
          label={t('home.visualReport')}
        />
      );
    default:
      return null;
  }
}
