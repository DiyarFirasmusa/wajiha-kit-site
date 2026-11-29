import { all } from './dom.ts';

/** How long a part keeps its loops going after the last sign of the visitor (arriving, scrolling, the mouse). */
const AWAKE_MS = 9000;

/**
 * Nothing moves where nobody looks, and nothing loops for nobody. Each part of the page (the header, each section, the
 * footer) is marked data-away while it is off screen; a part on screen plays its loops for a few seconds after the
 * visitor arrives, scrolls or moves the mouse over it, then is marked data-rest until they do again; and the whole
 * page is marked .is-hidden while its tab is in the background. The CSS (styles/calm.css) pauses every animation in
 * them, where it stands. An idle page then costs nothing: before this, the loops of every visible part kept the
 * browser recomputing styles every frame (about 200 ms of work a second on a laptop). The opening part never rests:
 * its chat is the page's story and plays while it is on screen.
 */
export function initCalm(signal: AbortSignal): void {
  const root = document.documentElement;
  const hide = (): void => {
    root.classList.toggle('is-hidden', document.hidden);
  };
  hide();
  document.addEventListener('visibilitychange', hide, { signal });

  const parts = all<HTMLElement>('main > section, header.top, footer.foot');
  if (parts.length === 0 || !('IntersectionObserver' in window)) {
    return;
  }
  const timers = new Map<HTMLElement, number>();
  const restless = (part: HTMLElement): boolean => part.matches('[data-hero]');

  const wake = (part: HTMLElement): void => {
    part.removeAttribute('data-rest');
    clearTimeout(timers.get(part));
    if (restless(part)) {
      return;
    }
    timers.set(
      part,
      window.setTimeout(() => part.setAttribute('data-rest', ''), AWAKE_MS),
    );
  };

  const watcher = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const part = entry.target as HTMLElement;
        part.toggleAttribute('data-away', !entry.isIntersecting);
        if (entry.isIntersecting) {
          wake(part);
        } else {
          clearTimeout(timers.get(part));
        }
      }
    },
    // A little margin, so a loop is already running when its part slides in.
    { rootMargin: '120px 0px' },
  );
  // The opening part never rests, so it counts as away as soon as most of it has left the screen.
  const heroWatcher = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).toggleAttribute('data-away', entry.intersectionRatio < 0.3);
      }
    },
    { threshold: [0, 0.3, 0.6, 1] },
  );
  for (const part of parts) {
    (restless(part) ? heroWatcher : watcher).observe(part);
  }

  // Any sign of the visitor wakes the parts on screen (scrolling) or the part under the mouse.
  let queued = 0;
  const wakeVisible = (): void => {
    if (queued) {
      return;
    }
    queued = requestAnimationFrame(() => {
      queued = 0;
      for (const part of parts) {
        if (!part.hasAttribute('data-away')) {
          wake(part);
        }
      }
    });
  };
  addEventListener('scroll', wakeVisible, { passive: true, signal });
  addEventListener('resize', wakeVisible, { passive: true, signal });
  for (const part of parts) {
    for (const type of ['pointermove', 'focusin', 'click'] as const) {
      part.addEventListener(type, () => part.hasAttribute('data-rest') && wake(part), {
        passive: true,
        signal,
      });
    }
  }

  signal.addEventListener('abort', () => {
    watcher.disconnect();
    heroWatcher.disconnect();
    cancelAnimationFrame(queued);
    for (const part of parts) {
      clearTimeout(timers.get(part));
      part.removeAttribute('data-away');
      part.removeAttribute('data-rest');
    }
    root.classList.remove('is-hidden');
  });
}
