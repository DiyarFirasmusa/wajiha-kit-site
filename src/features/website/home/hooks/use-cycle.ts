import { useEffect, useState } from 'react';

/** The next number of a walk 1..count, back to 1 after the last. */
export function nextInCycle(at: number, count: number): number {
  return (at % count) + 1;
}

/**
 * Lights one of `count` things at a time (1-based). While `alive` it walks 1, 2, 3 ... by itself every `stepMs`.
 * Pointing at, focusing or tapping one holds it until the visitor leaves; the walk goes on from there.
 */
export function useCycle(count: number, alive: boolean, stepMs: number) {
  const [at, setAt] = useState(1);
  const [held, setHeld] = useState<number | null>(null);

  useEffect(() => {
    if (!alive || held !== null) {
      return undefined;
    }
    const timer = window.setInterval(() => setAt((value) => nextInCycle(value, count)), stepMs);
    return () => window.clearInterval(timer);
  }, [alive, held, count, stepMs]);

  const hold = (n: number): void => setHeld(n);
  const release = (): void => {
    if (held !== null) {
      setAt(held);
    }
    setHeld(null);
  };

  return { on: held ?? at, holding: held !== null, hold, release };
}
