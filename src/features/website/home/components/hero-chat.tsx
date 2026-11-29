import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ConsoleBox } from '@/shared/components/console/console-box';
import { ConsoleHead } from '@/shared/components/console/console-head';
import { cx } from '@/shared/utils/cx';
import { useHydrated } from '@/shared/utils/use-hydrated';
import { BRANCH, PROJECT } from '../home-data';
import { eventKey, formatClock, isPicked, type RunEvent, type RunFrame } from '../hooks/run-frames';
import { useConsoleLabels } from '../hooks/use-console-labels';
import { ChatEvent } from './chat-event';

interface HeroChatProps {
  events: readonly RunEvent[];
  frame: RunFrame;
  playing: boolean;
  seconds: number;
  restarted: boolean;
  paused: boolean;
  onPause: () => void;
}

/** The opening console: it plays the first run by itself (useRun), with a button to pause it. */
export function HeroChat({
  events,
  frame,
  playing,
  seconds,
  restarted,
  paused,
  onPause,
}: HeroChatProps) {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const hydrated = useHydrated();
  const body = useRef<HTMLDivElement>(null);
  const ready = events.findIndex((event) => event.kind === 'ready');
  const working = playing && frame.shown <= ready;

  // Keep the newest message in view, as a chat does; a new pass starts from the top. It runs after every still of
  // the run (no dependency list): scrolling to where the body already is costs nothing.
  useEffect(() => {
    const element = body.current;
    if (!element || !playing) {
      return;
    }
    if (restarted) {
      element.scrollTop = 0;
      return;
    }
    element.scrollTop = element.scrollHeight;
  });

  return (
    <figure
      className="border-border bg-surface shadow-card relative z-10 flex flex-col overflow-hidden rounded-lg border text-start"
      aria-label={t('home.exampleTitle')}
    >
      <ConsoleHead
        labels={labels}
        project={PROJECT}
        branch={BRANCH}
        state={working ? 'working' : 'ready'}
        step={playing ? `${frame.shown}/${events.length}` : undefined}
        clock={playing ? formatClock(seconds) : undefined}
        progress={playing ? frame.shown / events.length : 1}
        endGap
      />
      <p className="sr-only">{t('home.chatSummary')}</p>
      <button
        type="button"
        className="text-muted hover:text-text absolute end-1 top-0.5 grid size-11 place-items-center rounded-sm"
        aria-pressed={paused}
        aria-label={paused ? t('home.chatPlay') : t('home.chatPause')}
        onClick={onPause}
        hidden={!hydrated}
      >
        {paused ? (
          <svg className="icon-directional size-3.5" viewBox="0 0 12 12" aria-hidden="true">
            <path className="fill-current" d="M2 1 L11 6 L2 11 Z" />
          </svg>
        ) : (
          <svg className="size-3.5" viewBox="0 0 12 12" aria-hidden="true">
            <path className="fill-current" d="M2 1 H5 V11 H2 Z M7 1 H10 V11 H7 Z" />
          </svg>
        )}
      </button>
      <div
        ref={body}
        className="flex h-112 flex-col gap-3 overflow-hidden scroll-smooth px-5 pt-5 pb-3"
        aria-hidden="true"
      >
        {events.map((event, index) => (
          <div key={eventKey(event)} className={cx(index < frame.shown ? 'home-in' : 'hidden')}>
            <ChatEvent event={event} picked={isPicked(frame, index)} />
          </div>
        ))}
        {frame.thinking && (
          <p className="text-faint flex items-center gap-2 text-sm">
            <span className="console-beat text-amber">✻</span>
            {labels.working}
          </p>
        )}
      </div>
      <ConsoleBox labels={labels} typed={frame.typed} />
    </figure>
  );
}
