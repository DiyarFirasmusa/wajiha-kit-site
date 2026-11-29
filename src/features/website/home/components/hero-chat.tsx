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
  /** The visitor asked for less motion: the run never plays and there is nothing to pause. */
  still: boolean;
  seconds: number;
  restarted: boolean;
  paused: boolean;
  onPause: () => void;
}

/**
 * The opening console (the live site's ChatWindow, played by its life.ts): it plays the first run by itself
 * (useRun), with a button to pause it. While it plays it carries the live site's classes: is-playing, is-working
 * until the project is ready, is-in on each shown step, is-picked on an answered question, and --wj-p, the line
 * under the header.
 */
export function HeroChat({
  events,
  frame,
  playing,
  still,
  seconds,
  restarted,
  paused,
  onPause,
}: HeroChatProps) {
  const { t } = useTranslation();
  const labels = useConsoleLabels();
  const hydrated = useHydrated();
  const chat = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const ready = events.findIndex((event) => event.kind === 'ready');
  const working = playing && frame.shown <= ready;

  // A run-time value for CSS goes through CSSOM: the CSP refuses style attributes.
  useEffect(() => {
    chat.current?.style.setProperty('--wj-p', String(playing ? frame.shown / events.length : 1));
  }, [playing, frame.shown, events.length]);

  // Keep the newest message in view, as a chat does; a new pass starts from the top. It runs after every still of
  // the run (no dependency list): scrolling to where the body already is costs nothing.
  useEffect(() => {
    const element = body.current;
    if (!element || !playing) {
      return;
    }
    element.scrollTop = restarted ? 0 : element.scrollHeight;
  });

  return (
    <figure
      ref={chat}
      className={cx(
        'chat live',
        playing && 'is-playing',
        working && 'is-working',
        paused && 'is-paused',
      )}
      aria-label={t('home.exampleTitle')}
      data-live=""
      data-tilt=""
    >
      <ConsoleHead
        labels={labels}
        project={PROJECT}
        branch={BRANCH}
        step={playing ? `${String(frame.shown)}/${String(events.length)}` : undefined}
        clock={playing ? formatClock(seconds) : undefined}
      />
      <p className="sr-only">{t('home.chatSummary')}</p>
      <button
        type="button"
        className="chat-pause"
        aria-pressed={paused}
        aria-label={paused ? t('home.chatPlay') : t('home.chatPause')}
        onClick={onPause}
        hidden={!hydrated || still}
      >
        <i aria-hidden="true" />
      </button>
      <div ref={body} className="chat-body" aria-hidden="true">
        {events.map((event, index) => (
          <ChatEvent
            key={eventKey(event)}
            event={event}
            state={cx(
              playing && index < frame.shown && 'is-in',
              playing && event.kind === 'ask' && isPicked(frame, index) && 'is-picked',
            )}
          />
        ))}
        <p className="chat-status" hidden={!frame.thinking} aria-hidden="true">
          <i className="ce-spark is-busy">✻</i>
          <span className="cs-think">{labels.working}</span>
          <b className="cs-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </b>
        </p>
      </div>
      <ConsoleBox labels={labels} live typed={frame.typed} typing={frame.typed !== ''} />
    </figure>
  );
}
