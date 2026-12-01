import { useEffect, useRef, useState } from 'react';

const STEP_AT = [0, 500, 1900, 3700, 4900, 7600] as const;
export const SCENE_END = STEP_AT.length - 1;

export function useScene(active: boolean, alive: boolean, still: boolean, replay: number): number {
  const [step, setStep] = useState<number>(SCENE_END);
  const played = useRef(-1);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (!active) {
      for (const timer of timers.current) {
        window.clearTimeout(timer);
      }
      timers.current = [];
      played.current = -1;
      return;
    }
    if (still || !alive || played.current === replay) {
      return;
    }
    for (const timer of timers.current) {
      window.clearTimeout(timer);
    }
    played.current = replay;
    timers.current = STEP_AT.map((ms, index) => window.setTimeout(() => setStep(index), ms));
  }, [active, alive, still, replay]);

  useEffect(
    () => () => {
      for (const timer of timers.current) {
        window.clearTimeout(timer);
      }
    },
    [],
  );

  return still ? SCENE_END : step;
}
