import { useEffect, useRef, useState } from 'react';

/** How long a part keeps its loops going after the last sign of the visitor (scroll, pointer, focus). */
export const REST_AFTER_MS = 9000;

interface AliveOptions {
  /** false: the part never rests while it is on screen (the opening chat is the page's story). */
  rest?: boolean;
  /** How much of the part must be on screen. */
  threshold?: number;
}

/** True when the visitor asked the system for less motion. Only call it in effects and handlers. */
export function prefersLessMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Nothing moves where nobody looks, and nothing loops for nobody. A part is alive while it is on screen, its tab is
 * in front, and the visitor did something (scrolled, moved the pointer over it, focused or clicked in it) in the last
 * nine seconds. Every loop of the home page starts from this: CSS pauses the animations of a part that is not alive
 * (`data-alive` on the part), and the timed walks wait for it. A visitor who asked for less motion is never "alive".
 */
export function useAlive<T extends HTMLElement>({
  rest = true,
  threshold = 0.25,
}: AliveOptions = {}) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  const [front, setFront] = useState(true);
  const [awake, setAwake] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const part = ref.current;
    if (!part || typeof IntersectionObserver !== 'function') {
      return undefined;
    }
    setStill(prefersLessMotion());
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setSeen(entry.isIntersecting);
        }
      },
      { threshold },
    );
    watcher.observe(part);

    const showing = (): void => setFront(document.visibilityState !== 'hidden');
    showing();
    document.addEventListener('visibilitychange', showing);

    let timer = 0;
    const wake = (): void => {
      setAwake(true);
      window.clearTimeout(timer);
      if (rest) {
        timer = window.setTimeout(() => setAwake(false), REST_AFTER_MS);
      }
    };
    wake();
    const options = { passive: true } as const;
    window.addEventListener('scroll', wake, options);
    window.addEventListener('resize', wake, options);
    part.addEventListener('pointermove', wake, options);
    part.addEventListener('focusin', wake);
    part.addEventListener('click', wake);

    return () => {
      watcher.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', showing);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      part.removeEventListener('pointermove', wake);
      part.removeEventListener('focusin', wake);
      part.removeEventListener('click', wake);
    };
  }, [rest, threshold]);

  return { ref, alive: seen && front && awake && !still, still };
}
