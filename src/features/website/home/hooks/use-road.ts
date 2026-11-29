import { useEffect, useRef, useState, type RefObject } from 'react';
import { roadPath, roadProgress, type Box, type Point, type Road } from './road-path';
import { prefersLessMotion } from './use-alive';

/** The road is drawn only where the steps stand in two rows of three (the live site's 961px). */
const WIDE = '(min-width: 60.0625rem)';
const SAMPLES = 240;

function centre(element: Element, origin: DOMRect): Point {
  const r = element.getBoundingClientRect();
  return { x: r.left - origin.left + r.width / 2, y: r.top - origin.top + r.height / 2 };
}

function box(element: Element, origin: DOMRect): Box {
  const r = element.getBoundingClientRect();
  return {
    top: r.top - origin.top,
    bottom: r.bottom - origin.top,
    left: r.left - origin.left,
    right: r.right - origin.left,
  };
}

/**
 * Measures the six steps and draws one line through them (roadPath), then draws it further as the page scrolls:
 * each number and arrowhead lights (`data-reached`) when the line reaches it, and the part gets `data-drawn` once
 * the line is whole. Measured again on resize and once the fonts have settled. On narrow screens there is no road.
 */
export function useRoad(from?: RefObject<HTMLOListElement | null>) {
  const own = useRef<HTMLOListElement>(null);
  const holder = from ?? own;
  const ink = useRef<SVGPathElement>(null);
  const dots = useRef<(HTMLElement | null)[]>([]);
  const words = useRef<HTMLDivElement>(null);
  const windows = useRef<(HTMLElement | null)[]>([]);
  const heads = useRef<(SVGPathElement | null)[]>([]);
  const [road, setRoad] = useState<(Road & { width: number; height: number }) | null>(null);

  // Measure.
  useEffect(() => {
    const part = holder.current;
    if (!part) {
      return undefined;
    }
    let frame = 0;
    const measure = (): void => {
      const origin = part.getBoundingClientRect();
      const found = dots.current.filter((dot): dot is HTMLElement => dot !== null);
      const panes = windows.current
        .slice(3, 6)
        .filter((pane): pane is HTMLElement => pane !== null);
      const label = words.current;
      const wide = typeof matchMedia === 'function' && matchMedia(WIDE).matches;
      if (!wide || found.length !== 6 || panes.length !== 3 || !label) {
        setRoad(null);
        return;
      }
      const [a, b, c, d, e, f] = found.map((dot) => centre(dot, origin));
      const [w4, w5, w6] = panes.map((pane) => box(pane, origin));
      if (!a || !b || !c || !d || !e || !f || !w4 || !w5 || !w6) {
        return;
      }
      const texts = [...label.children].map((child) => box(child, origin));
      setRoad({
        ...roadPath({ dots: [a, b, c, d, e, f], words: texts, windows: [w4, w5, w6] }),
        width: origin.width,
        height: origin.height,
      });
    };
    const soon = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    void document.fonts?.ready.then(soon);
    window.addEventListener('resize', soon, { passive: true });
    const watcher = typeof ResizeObserver === 'function' ? new ResizeObserver(soon) : null;
    watcher?.observe(part);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', soon);
      watcher?.disconnect();
    };
  }, [holder]);

  // Draw with the scroll.
  useEffect(() => {
    const part = holder.current;
    const line = ink.current;
    if (!part || !line || !road) {
      return undefined;
    }
    const total = line.getTotalLength();
    const samples = Array.from({ length: SAMPLES + 1 }, (_, i) =>
      line.getPointAtLength((total * i) / SAMPLES),
    );
    const along = (x: number, y: number): number => {
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      samples.forEach((point, i) => {
        const distance = Math.hypot(point.x - x, point.y - y);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      return best / SAMPLES;
    };
    const origin = part.getBoundingClientRect();
    const marks = [
      ...dots.current.map((dot) => {
        const point = dot ? centre(dot, origin) : { x: 0, y: 0 };
        return { el: dot, at: dot ? along(point.x, point.y) - 0.004 : 1 };
      }),
      ...heads.current.map((head, i) => ({
        el: head,
        at: along(road.heads[i]?.x ?? 0, road.heads[i]?.y ?? 0),
      })),
    ];
    const top = origin.top + window.scrollY;
    const span = {
      from: top + road.begin.y - window.innerHeight * 0.85,
      to: top + road.end.y - window.innerHeight * 0.55,
    };
    const still = prefersLessMotion();
    let frame = 0;
    const follow = (): void => {
      const done = still ? 1 : roadProgress(window.scrollY, span.from, span.to);
      line.style.setProperty('stroke-dashoffset', String(1 - done));
      for (const { el, at } of marks) {
        el?.toggleAttribute('data-reached', done >= at);
      }
      part.toggleAttribute('data-drawn', done >= 1);
    };
    const soon = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(follow);
    };
    follow();
    window.addEventListener('scroll', soon, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', soon);
    };
  }, [road, holder]);

  const dotRef =
    (index: number) =>
    (element: HTMLElement | null): void => {
      dots.current[index] = element;
    };
  const windowRef =
    (index: number) =>
    (element: HTMLElement | null): void => {
      windows.current[index] = element;
    };
  const headRef =
    (index: number) =>
    (element: SVGPathElement | null): void => {
      heads.current[index] = element;
    };

  return { holder, ink, words, road, dotRef, windowRef, headRef };
}
