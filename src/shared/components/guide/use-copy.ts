import { useEffect, useRef, useState } from 'react';

export type CopyState = 'idle' | 'copied' | 'failed';

const RESET_AFTER_MS = 2200;

// The marks that keep English words in order inside Arabic text are invisible, and a command that starts with one
// fails, so they never go to the clipboard.
const DIRECTION_MARKS = /[‎‏‪-‮⁦-⁩]/g;

/** The words as they go to the clipboard: without the invisible direction marks. */
export function clipboardText(words: string): string {
  return words.replace(DIRECTION_MARKS, '');
}

/**
 * Copies words to the clipboard and says how it went for a moment: "copied", or "failed" where the clipboard is
 * refused (a plain-http address, an older browser), so the visitor can select the words and copy them.
 */
export function useCopy(words: string) {
  const [state, setState] = useState<CopyState>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(): Promise<CopyState> {
    let next: CopyState;
    try {
      await navigator.clipboard.writeText(clipboardText(words));
      next = 'copied';
    } catch {
      next = 'failed';
    }
    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), RESET_AFTER_MS);
    return next;
  }

  return { state, copy };
}
