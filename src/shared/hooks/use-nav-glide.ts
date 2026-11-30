import { useEffect, type RefObject } from 'react';

/** The gaps, in px, between a link and the two sides of its row: what the glide box is clipped to. */
export function gapsOf(row: Pick<HTMLElement, 'clientWidth'>, link: HTMLElement) {
  const start = link.offsetLeft;
  return { start, end: row.clientWidth - (start + link.offsetWidth) };
}

/**
 * The header row's moving highlight: one soft box that glides to the link you point at or focus and rests on
 * the link that is current (a MutationObserver follows `aria-current`). It only sets two CSS variables on the row (CSSOM, allowed by the CSP), so nothing
 * re-renders; chrome-nav.css draws the box.
 */
export function useNavGlide(rowRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const row = rowRef.current;
    if (row === null) {
      return;
    }
    const place = (link: HTMLElement | null) => {
      if (link === null || link.offsetWidth === 0) {
        row.style.removeProperty('--glide-start');
        row.style.removeProperty('--glide-end');
        return;
      }
      const gaps = gapsOf(row, link);
      row.style.setProperty('--glide-start', `${gaps.start}px`);
      row.style.setProperty('--glide-end', `${gaps.end}px`);
    };
    const rest = () => place(row.querySelector<HTMLElement>('a[aria-current]'));
    const over = (event: Event) => {
      const link = (event.target as Element).closest<HTMLElement>('a');
      place(link !== null && row.contains(link) ? link : null);
    };
    rest();
    const watch = new MutationObserver(rest);
    watch.observe(row, { attributes: true, attributeFilter: ['aria-current'], subtree: true });
    row.addEventListener('mouseover', over);
    row.addEventListener('focusin', over);
    row.addEventListener('mouseleave', rest);
    row.addEventListener('focusout', rest);
    window.addEventListener('resize', rest);
    return () => {
      watch.disconnect();
      row.removeEventListener('mouseover', over);
      row.removeEventListener('focusin', over);
      row.removeEventListener('mouseleave', rest);
      row.removeEventListener('focusout', rest);
      window.removeEventListener('resize', rest);
    };
  }, [rowRef]);
}
