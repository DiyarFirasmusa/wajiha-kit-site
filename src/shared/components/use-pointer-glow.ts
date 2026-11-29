import { useEffect, type RefObject } from 'react';

/**
 * The grid under the page lights up around a mouse pointer. The pointer position is passed to CSS as two
 * variables set on `groundRef` (CSSOM, allowed by the CSP), at most once per animation frame, and
 * `data-lit` shows the light. Nothing runs on a touch screen (no hover, or a coarse pointer), for a visitor
 * who asked for less motion, or in a background tab; the light goes out when the pointer leaves the page.
 */
export function usePointerGlow(groundRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const ground = groundRef.current;
    if (
      ground === null ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      ground.style.setProperty('--px', `${x}px`);
      ground.style.setProperty('--py', `${y}px`);
      ground.dataset['lit'] = 'true';
    };
    const goOut = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      delete ground.dataset['lit'];
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || document.hidden) {
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (frame === 0) {
        frame = requestAnimationFrame(paint);
      }
    };
    const handleVisibilityChange = () => {
      if (document.hidden) {
        goOut();
      }
    };
    const root = document.documentElement;
    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    root.addEventListener('pointerleave', goOut);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      goOut();
      document.removeEventListener('pointermove', handlePointerMove);
      root.removeEventListener('pointerleave', goOut);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [groundRef]);
}
