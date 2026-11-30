import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { prefersLessMotion } from './use-alive';

const NARROW = '(max-width: 56.25rem)';
/** The reading line: a step counts as reached once its node is above this share of the screen. */
const LINE = 0.6;
/** How much of the gap to the scroll position the arrow closes each frame: it glides instead of jumping. */
const EASE = 0.14;

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * The thread of "How it works": a line between the first and the last node that fills as the page scrolls, the nodes
 * it has passed (`lit`, how many), and the step being read (the last lit one). Geometry is measured from the DOM
 * (`.zz-node`), so it follows any width, language direction and font; the fill goes through CSSOM (`--p`, `--st`,
 * `--sh`: the CSP refuses style attributes) and nothing re-renders per frame, only when a node is passed. `pairs` is
 * true where two steps stand on one level (wide screens: both nodes are passed together). Nothing runs
 * while the part is off screen. `go(k)` scrolls step k to the middle of the screen.
 */
export function useSpine(root: RefObject<HTMLElement | null>) {
  const spine = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const [pairs, setPairs] = useState(true);

  useEffect(() => {
    const zone = root.current;
    const line = spine.current;
    if (zone === null || line === null) {
      return undefined;
    }
    const all = [...zone.querySelectorAll<HTMLElement>('.zz-node')];
    if (all.length === 0) {
      return undefined;
    }
    // The nodes that are drawn now: one per level on a wide screen, one per step on a phone.
    const shown = () => all.filter((node) => node.getClientRects().length > 0);
    const narrow = window.matchMedia(NARROW);
    const syncPairs = () => setPairs(!narrow.matches);
    syncPairs();
    narrow.addEventListener('change', syncPairs);
    let visible = true;
    let frame = 0;
    let last = -1;

    const measure = () => {
      const area = zone.getBoundingClientRect();
      const nodes = shown();
      const first = nodes[0]?.getBoundingClientRect();
      const lastNode = nodes.at(-1)?.getBoundingClientRect();
      const words = zone.querySelectorAll('.zz-words');
      const bottom = words.item(words.length - 1)?.getBoundingClientRect().bottom;
      if (first === undefined || lastNode === undefined) {
        return;
      }
      const top = zone.querySelector('.zz-cw')?.getBoundingClientRect().top;
      const from = narrow.matches || top === undefined ? first.top + first.height / 2 : top;
      const end =
        narrow.matches || bottom === undefined ? lastNode.top + lastNode.height / 2 : bottom;
      zone.style.setProperty('--st', `${String(from - area.top)}px`);
      zone.style.setProperty('--sh', `${String(end - from)}px`);
    };

    let shown01 = 0;
    let started = false;

    const update = () => {
      frame = 0;
      if (!visible) {
        return;
      }
      const y = window.innerHeight * LINE;
      const box = line.getBoundingClientRect();
      const target = clamp(box.height > 0 ? (y - box.top) / box.height : 0);
      if (!started || prefersLessMotion()) {
        shown01 = target;
        started = true;
      } else {
        shown01 += (target - shown01) * EASE;
        if (Math.abs(target - shown01) < 0.0004) {
          shown01 = target;
        }
      }
      if (shown01 !== last) {
        zone.style.setProperty('--p', shown01.toFixed(4));
        last = shown01;
      }
      const head = box.top + shown01 * box.height;
      setLit(
        shown().filter((node) => {
          const r = node.getBoundingClientRect();
          return r.top + r.height / 2 <= head + 2;
        }).length,
      );
      if (shown01 !== target) {
        soon();
      }
    };

    function soon() {
      if (frame === 0) {
        frame = requestAnimationFrame(update);
      }
    }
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
      narrow.removeEventListener('change', syncPairs);
    };
  }, [root]);

  const go = useCallback(
    (step: number) => {
      const row = root.current?.querySelectorAll('.zz-row')[step];
      if (!row) {
        return;
      }
      const narrow = window.matchMedia(NARROW).matches;
      const target = narrow ? row.querySelector('.zz-node.is-step') : row.querySelector('.zz-cw');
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

  return { spine, lit, pairs, go };
}
