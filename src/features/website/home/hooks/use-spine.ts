import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { prefersLessMotion } from './use-alive';

const NARROW = '(max-width: 56.25rem)';
/** The reading line: a step counts as reached once its node is above this share of the screen. */
const LINE = 0.5;

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * The thread of "How it works": a line between the first and the last node that fills as the page scrolls, the nodes
 * it has passed (`lit`, how many), and the step being read (the last lit one). Geometry is measured from the DOM
 * (`.zz-node`), so it follows any width, language direction and font; the fill goes through CSSOM (`--p`, `--st`,
 * `--sh`: the CSP refuses style attributes) and nothing re-renders per frame, only when a node is passed. Nothing runs
 * while the part is off screen. `go(k)` scrolls step k to the middle of the screen.
 */
export function useSpine(root: RefObject<HTMLElement | null>) {
  const spine = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const zone = root.current;
    const line = spine.current;
    const ink = fill.current;
    if (zone === null || line === null || ink === null) {
      return undefined;
    }
    const nodes = [...zone.querySelectorAll<HTMLElement>('.zz-node')];
    if (nodes.length === 0) {
      return undefined;
    }
    let visible = true;
    let frame = 0;
    let last = -1;

    const measure = () => {
      const area = zone.getBoundingClientRect();
      const first = nodes[0]?.getBoundingClientRect();
      const end = nodes.at(-1)?.getBoundingClientRect();
      if (first === undefined || end === undefined) {
        return;
      }
      const from = first.top + first.height / 2;
      line.style.setProperty('--st', `${String(from - area.top)}px`);
      line.style.setProperty('--sh', `${String(end.top + end.height / 2 - from)}px`);
    };

    const update = () => {
      frame = 0;
      if (!visible) {
        return;
      }
      const y = window.innerHeight * LINE;
      const box = line.getBoundingClientRect();
      const share = clamp(box.height > 0 ? (y - box.top) / box.height : 0);
      if (share !== last) {
        ink.style.setProperty('--p', share.toFixed(4));
        last = share;
      }
      setLit(
        nodes.filter((node) => {
          const r = node.getBoundingClientRect();
          return r.top + r.height / 2 <= y + 2;
        }).length,
      );
    };

    const soon = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    };
    const remeasure = () => {
      measure();
      soon();
    };

    const watcher = new IntersectionObserver(
      (entries) => {
        visible = entries.at(-1)?.isIntersecting ?? false;
        if (visible) {
          soon();
        }
      },
      { threshold: 0.05 },
    );
    watcher.observe(zone);
    const resize = new ResizeObserver(remeasure);
    resize.observe(zone);
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', remeasure);
    if ('fonts' in document) {
      void document.fonts.ready.then(remeasure);
    }
    remeasure();
    return () => {
      watcher.disconnect();
      resize.disconnect();
      window.removeEventListener('scroll', soon);
      window.removeEventListener('resize', remeasure);
      cancelAnimationFrame(frame);
    };
  }, [root]);

  const go = useCallback(
    (step: number) => {
      const row = root.current?.querySelectorAll('.zz-row')[step];
      if (!row) {
        return;
      }
      const narrow = window.matchMedia(NARROW).matches;
      const target = narrow ? row.querySelector('.zz-node') : row.querySelector('.zz-item');
      if (target === null) {
        return;
      }
      const box = target.getBoundingClientRect();
      const top = narrow
        ? box.top + window.scrollY - window.innerHeight * 0.35
        : box.top + window.scrollY + box.height / 2 - window.innerHeight / 2;
      window.scrollTo({ top, behavior: prefersLessMotion() ? 'auto' : 'smooth' });
    },
    [root],
  );

  return { spine, fill, lit, go };
}
