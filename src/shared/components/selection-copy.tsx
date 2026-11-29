import { useEffect, useRef, useState, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';

/** Shorter selections (a stray click) get no pill. */
const MIN_LENGTH = 2;
/** How long "Copied" stays before the pill leaves. */
const DONE_FOR_MS = 1100;

type Pill = { text: string; isCopied: boolean };

/** The selected words inside `scope`, with the box they sit in, or undefined (nothing, a field, elsewhere). */
function pickSelection(scope: HTMLElement): { text: string; box: DOMRect } | undefined {
  const selection = window.getSelection();
  const text = selection?.toString().trim() ?? '';
  if (selection === null || selection.rangeCount === 0 || text.length < MIN_LENGTH) {
    return undefined;
  }
  const range = selection.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const holder = node instanceof Element ? node : node.parentElement;
  if (
    holder === null ||
    !scope.contains(holder) ||
    holder.closest('input, textarea, [contenteditable]') !== null
  ) {
    return undefined;
  }
  const box = range.getBoundingClientRect();
  return box.width === 0 && box.height === 0 ? undefined : { text, box };
}

/**
 * Selecting words answers back: a small "Copy" pill rises above words selected inside `scope` (the page's
 * main), copies them when pressed and says so, then leaves. It leaves too when the selection is cleared, the
 * page scrolls or Escape is pressed. Fields are left alone. The pill's place is two CSS variables set from a
 * ref (no inline style); it is a real button, so it is reachable and named.
 */
export function SelectionCopy({ scope }: { scope: RefObject<HTMLElement | null> }) {
  const { t } = useTranslation();
  const [pill, setPill] = useState<Pill | undefined>(undefined);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const hide = () => setPill(undefined);
    const show = () => {
      const area = scope.current;
      const picked = area === null ? undefined : pickSelection(area);
      const button = buttonRef.current;
      if (picked === undefined || button === null) {
        hide();
        return;
      }
      button.style.setProperty(
        '--sel-x',
        `${Math.round(picked.box.left + picked.box.width / 2)}px`,
      );
      button.style.setProperty('--sel-y', `${Math.round(picked.box.top)}px`);
      setPill({ text: picked.text, isCopied: false });
    };
    // Placed when the hand lets go of the selection, not on every change while dragging.
    const showSoon = () => {
      clearTimeout(timer);
      timer = setTimeout(show, 10);
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        hide();
      } else if (event.shiftKey || event.key.startsWith('Arrow')) {
        showSoon();
      }
    };
    const handleSelectionChange = () => {
      if ((window.getSelection()?.toString().trim() ?? '') === '') {
        hide();
      }
    };
    document.addEventListener('pointerup', showSoon);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('selectionchange', handleSelectionChange);
    window.addEventListener('scroll', hide, { passive: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerup', showSoon);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('selectionchange', handleSelectionChange);
      window.removeEventListener('scroll', hide);
    };
  }, [scope]);

  useEffect(() => {
    if (pill?.isCopied !== true) {
      return undefined;
    }
    const timer = setTimeout(() => setPill(undefined), DONE_FOR_MS);
    return () => clearTimeout(timer);
  }, [pill]);

  const handleCopy = () => {
    if (pill === undefined) {
      return;
    }
    navigator.clipboard.writeText(pill.text).then(
      () => setPill({ text: pill.text, isCopied: true }),
      () => setPill(undefined),
    );
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      hidden={pill === undefined}
      className="select-pill"
      data-copied={pill?.isCopied === true ? 'true' : undefined}
      // Pressing the pill must not clear the selection it is about to copy.
      onPointerDown={(event) => event.preventDefault()}
      onClick={handleCopy}
    >
      <span aria-live="polite">
        {pill?.isCopied === true ? t('common.copied') : t('common.copy')}
      </span>
    </button>
  );
}
