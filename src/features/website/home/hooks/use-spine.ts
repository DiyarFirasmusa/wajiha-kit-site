import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { prefersLessMotion } from './use-alive';

const NARROW = '(max-width: 56.25rem)';
/** The height on the screen where the reader reads: the thread is filled down to it (share of the screen). */
const READ = 0.45;
/** How much of the remaining distance the head covers each frame, so a jump of the wheel still glides. */
const EASE = 0.09;

/**
 * The thread of "How it works": a line between the first and the last node that fills with the page's scroll (nothing
 * is held or blocked, a fast scroll just passes), the step being read (`read`), the nodes its head has passed (`lit`, how many). Geometry is measured from the DOM
 * (`.zz-node`), so it follows any width, language direction and font; the fill goes through CSSOM (`--p`, `--st`,
 * `--sh`: the CSP refuses style attributes) and nothing re-renders per frame, only when a node is passed. `pairs` is
 * true where two steps stand on one level (wide screens: both nodes are passed together). Nothing runs
 * while the part is off screen. `go(k)` scrolls step k to the middle of the screen.
 */
export function useSpine(root: RefObject<HTMLElement | null>) {
  const spine = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const [read, setRead] = useState(0);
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
    const steps = zone.querySelectorAll('.zz-row').length;

    const update = () => {
      frame = 0;
      if (!visible) {
        return;
      }
      const box = line.getBoundingClientRect();
      const mark = window.innerHeight * READ;
      const target = box.height > 0 ? Math.min(1, Math.max(0, (mark - box.top) / box.height)) : 0;
      const gap = target - shown01;
      shown01 = prefersLessMotion() || Math.abs(gap) < 0.002 ? target : shown01 + gap * EASE;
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
      setRead(Math.max(0, Math.min(steps - 1, Math.floor(shown01 * steps))));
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
      const thread = spine.current;
      const target = narrow ? row.querySelector('.zz-node.is-step') : thread;
      if (target === null) {
        return;
      }
      const box = target.getBoundingClientRect();
      const count = root.current?.querySelectorAll('.zz-row').length ?? 1;
      // Wide: two steps share a level, so the place to scroll to is where the thread's head reads this one.
      const top = narrow
        ? box.top + window.scrollY - window.innerHeight * 0.35
        : box.top +
          window.scrollY +
          (box.height * (step + 0.5)) / count -
          window.innerHeight * READ;
      window.scrollTo({
        top,
        behavior: prefersLessMotion() ? 'auto' : 'smooth',
      });
    },
    [root],
  );

  return { spine, lit, read, pairs, go };
}
