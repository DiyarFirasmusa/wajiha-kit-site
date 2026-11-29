import { useEffect, useState } from 'react';

/** The part being read once the page is scrolled to its end: the last one, even if it is too short to reach the top. */
export function sectionAtEnd(ids: readonly string[], isAtEnd: boolean): string | undefined {
  return isAtEnd ? ids.at(-1) : undefined;
}

const END_SLACK_PX = 4;

/**
 * The id of the page part being read: the one crossing a line a fifth of the way down the screen, or the last one
 * at the end of the page. Watches only the parts named, by their ids.
 */
export function useActiveSection(ids: readonly string[]): string | undefined {
  const [current, setCurrent] = useState<string | undefined>(undefined);
  const key = ids.join(' ');

  useEffect(() => {
    const names = key.split(' ').filter(Boolean);
    const parts = names
      .map((id) => document.getElementById(id))
      .filter((part): part is HTMLElement => part !== null);
    if (parts.length === 0) {
      return;
    }
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCurrent(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    for (const part of parts) {
      watcher.observe(part);
    }
    let frame = 0;
    const checkEnd = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const isAtEnd =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - END_SLACK_PX;
        const last = sectionAtEnd(names, isAtEnd);
        if (last !== undefined) {
          setCurrent(last);
        }
      });
    };
    window.addEventListener('scroll', checkEnd, { passive: true });
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', checkEnd);
    };
  }, [key]);

  return current;
}
