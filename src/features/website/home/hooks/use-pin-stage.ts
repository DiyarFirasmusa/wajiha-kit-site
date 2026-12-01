import { useEffect, useRef, useState } from 'react';

const NARROW = '(max-width: 56.25rem)';

export function usePinStage(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const box = ref.current;
    if (box === null) {
      return undefined;
    }
    const narrow = window.matchMedia(NARROW);
    let frame = 0;

    const read = () => {
      frame = 0;
      const screen = box.firstElementChild;
      if (!narrow.matches || screen === null) {
        return;
      }
      const screenBox = screen.getBoundingClientRect();
      const slid =
        screenBox.top -
        box.getBoundingClientRect().top -
        parseFloat(getComputedStyle(box).paddingBlockStart);
      const run = parseFloat(getComputedStyle(box, '::after').blockSize);
      const progress = run > 0 ? Math.min(1, Math.max(0, slid / run)) : 0;
      setStep(Math.min(count - 1, Math.floor(progress * count)));
    };
    const soon = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(read);
      }
    };
    const sync = () => {
      setPinned(narrow.matches);
      if (!narrow.matches) {
        setStep(0);
      }
      soon();
    };

    sync();
    narrow.addEventListener('change', sync);
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    return () => {
      narrow.removeEventListener('change', sync);
      window.removeEventListener('scroll', soon);
      window.removeEventListener('resize', soon);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  return { ref, pinned, step };
}
