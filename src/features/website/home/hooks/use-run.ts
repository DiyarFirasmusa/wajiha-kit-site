import { useEffect, useMemo, useState } from 'react';
import { useHydrated } from '@/shared/utils/use-hydrated';
import { buildRunFrames, runClock, type RunEvent, type RunFrame } from './run-frames';

interface RunPosition {
  /** The first pass skips typing the opening message; the passes after it start from an empty box. */
  pass: 'opening' | 'loop';
  index: number;
}

/**
 * Plays the opening run while `free` (on screen, tab in front, not paused) and holds where it is otherwise.
 * Until it starts (the server HTML), and for a visitor who asked for less motion (`still`), every event shows at
 * once: `playing` is false and the frame is the finished conversation.
 */
export function useRun(events: readonly RunEvent[], free: boolean, still: boolean) {
  const opening = useMemo(() => buildRunFrames(events, true), [events]);
  const loop = useMemo(() => buildRunFrames(events, false), [events]);
  const clocks = useMemo(
    () => ({ opening: runClock(opening), loop: runClock(loop) }),
    [opening, loop],
  );
  const [position, setPosition] = useState<RunPosition>({ pass: 'opening', index: 0 });
  // The server HTML and the first browser render show the finished conversation; the run starts after hydration.
  const playing = useHydrated() && !still;

  const { pass, index } = position;
  const frames = pass === 'loop' ? loop : opening;
  const wait = frames[index]?.ms ?? 0;

  useEffect(() => {
    if (!free || !playing) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setPosition(
        index + 1 < frames.length ? { pass, index: index + 1 } : { pass: 'loop', index: 0 },
      );
    }, wait);
    return () => window.clearTimeout(timer);
  }, [free, playing, pass, index, frames, wait]);

  const done: RunFrame = { shown: events.length, picked: true, typed: '', thinking: false, ms: 0 };
  const frame = playing ? (frames[index] ?? done) : done;
  const seconds = playing ? ((pass === 'loop' ? clocks.loop : clocks.opening)[index] ?? 0) : 0;

  return { frame, playing, seconds, restarted: pass === 'loop' && index === 0 };
}
