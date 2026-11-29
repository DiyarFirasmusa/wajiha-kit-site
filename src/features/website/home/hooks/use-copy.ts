import { useEffect, useRef, useState } from 'react';

const RESET_AFTER_MS = 2200;

// The marks that keep Latin words in order inside Arabic text are invisible, and a command that starts with one
// fails, so they never go to the clipboard. Built from char codes so no invisible character lives in this file.
const BIDI_MARKS = new RegExp(
  `[${String.fromCharCode(0x200e)}${String.fromCharCode(0x200f)}${String.fromCharCode(0x2066)}-${String.fromCharCode(0x2069)}${String.fromCharCode(0x202a)}-${String.fromCharCode(0x202e)}]`,
  'g',
);

/** The words as they go to the clipboard: without the invisible direction marks. */
export function clipboardText(words: string): string {
  return words.replace(BIDI_MARKS, '');
}

export type CopyStatus = 'idle' | 'done' | 'failed';

/**
 * Copies words to the clipboard and says how it went for a few seconds. Where the clipboard is refused (plain http,
 * an older browser) it selects the words on the page instead (`selectFrom`), so the visitor can copy them by hand.
 */
export function useCopy() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (words: string, selectFrom?: HTMLElement | null): Promise<void> => {
    let next: CopyStatus = 'done';
    try {
      await navigator.clipboard.writeText(clipboardText(words));
    } catch {
      next = 'failed';
      if (selectFrom) {
        getSelection()?.selectAllChildren(selectFrom);
      }
    }
    setStatus(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus('idle'), RESET_AFTER_MS);
  };

  return { status, copy };
}
