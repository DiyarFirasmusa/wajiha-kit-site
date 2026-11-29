import { useEffect, useState, type RefObject } from 'react';

/** A part counts as "being read" once its top has passed this share of the screen. */
const READING_LINE = 0.4;
/** The header lifts into its floating bar once the page has moved this far. */
const SCROLLED_AFTER = 8;

/** The last part whose top has passed the reading line, or undefined above the first one. */
export function readingSection(
  tops: readonly { id: string; top: number }[],
  viewportHeight: number,
): string | undefined {
  return tops.findLast((part) => part.top <= viewportHeight * READING_LINE)?.id;
}

/** How far down the page is read, from 0 to 1 (0 for a page that does not scroll). */
export function scrollProgress(
  scrollTop: number,
  scrollHeight: number,
  viewportHeight: number,
): number {
  const range = scrollHeight - viewportHeight;
  return range > 0 ? Math.min(1, Math.max(0, scrollTop / range)) : 0;
}

/**
 * The header's answer to the scroll: whether the page has moved (the floating bar), which of `sectionIds` is
 * being read (its link is marked), and the reading line, whose length is a CSS variable set on `progressRef`
 * (CSSOM, allowed by the CSP; no re-render per frame). Read once per animation frame; a background tab gets no
 * scroll events, so nothing runs there.
 */
export function useHeaderScroll(
  progressRef: RefObject<HTMLElement | null>,
  sectionIds: readonly string[],
): { isScrolled: boolean; reading: string | undefined } {
  const [isScrolled, setIsScrolled] = useState(false);
  const [reading, setReading] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    const update = () => {
      setIsScrolled(window.scrollY > SCROLLED_AFTER);
      progressRef.current?.style.setProperty(
        '--progress',
        String(scrollProgress(window.scrollY, root.scrollHeight, window.innerHeight)),
      );
      if (sectionIds.length > 0) {
        const tops = sectionIds.flatMap((id) => {
          const part = document.getElementById(id);
          return part === null ? [] : [{ id, top: part.getBoundingClientRect().top }];
        });
        setReading(readingSection(tops, window.innerHeight));
      } else {
        setReading(undefined);
      }
    };
    let frame = 0;
    const soon = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      }
    };
    update();
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', soon);
      window.removeEventListener('resize', soon);
    };
  }, [progressRef, sectionIds]);

  return { isScrolled, reading };
}
