import { useRef, useState, type KeyboardEvent } from 'react';

/** Where an arrow key moves in a row of tabs: the arrow points the way on screen, so RTL flips it. */
export function tabAfterKey(key: string, at: number, count: number, rtl: boolean): number | null {
  if (key === 'Home') {
    return 0;
  }
  if (key === 'End') {
    return count - 1;
  }
  const step =
    key === 'ArrowRight' ? (rtl ? -1 : 1) : key === 'ArrowLeft' ? (rtl ? 1 : -1) : undefined;
  return step === undefined ? null : (at + step + count) % count;
}

/** The tabs pattern: one selected tab, a roving tabindex, arrows (mirrored in RTL), Home and End. */
export function useTabs(count: number) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const next = tabAfterKey(event.key, selected, count, rtl);
    if (next === null) {
      return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  const tabRef =
    (index: number) =>
    (element: HTMLButtonElement | null): void => {
      tabs.current[index] = element;
    };

  return { selected, select: setSelected, onKeyDown, tabRef };
}
