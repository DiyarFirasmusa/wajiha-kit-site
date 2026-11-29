import { useRef } from 'react';
import { usePointerGlow } from '@/shared/components/use-pointer-glow';

/**
 * The ground of every page: the plain grid of lines, fixed behind the content, lit in orange around a mouse
 * pointer (chrome.css draws both; usePointerGlow moves the light). Decoration only.
 */
export function PageGround() {
  const groundRef = useRef<HTMLDivElement>(null);
  usePointerGlow(groundRef);
  return <div ref={groundRef} aria-hidden="true" className="chrome-ground" />;
}
