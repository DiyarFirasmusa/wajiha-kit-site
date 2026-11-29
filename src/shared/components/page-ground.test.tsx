import { act, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PageGround } from './page-ground';

/** jsdom has no PointerEvent: a mouse event that carries the pointer type is enough for the handler. */
function movePointer(pointerType: string, x: number, y: number): void {
  const event = new MouseEvent('pointermove', { clientX: x, clientY: y, bubbles: true });
  Object.defineProperty(event, 'pointerType', { value: pointerType });
  document.dispatchEvent(event);
}

const systemMatchMedia = window.matchMedia;

/** Answers every media query with `matches`, so the test decides what kind of screen it is. */
function screenWith(matches: (query: string) => boolean): void {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({ matches: matches(query), media: query }),
  });
}

function ground(container: HTMLElement): HTMLElement {
  const element = container.querySelector<HTMLElement>('.chrome-ground');
  expect(element).not.toBeNull();
  return element ?? container;
}

describe('PageGround', () => {
  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', { writable: true, value: systemMatchMedia });
  });

  it('is decoration: hidden from assistive technology', () => {
    const { container } = render(<PageGround />);
    expect(ground(container)).toHaveAttribute('aria-hidden', 'true');
  });

  it('lights the grid where a mouse points, through CSS variables', async () => {
    screenWith((query) => query.includes('hover: hover'));
    const { container } = render(<PageGround />);
    movePointer('mouse', 120, 340);
    await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    expect(ground(container).style.getPropertyValue('--px')).toBe('120px');
    expect(ground(container).style.getPropertyValue('--py')).toBe('340px');
    expect(ground(container)).toHaveAttribute('data-lit', 'true');

    document.documentElement.dispatchEvent(new MouseEvent('pointerleave'));
    expect(ground(container)).not.toHaveAttribute('data-lit');
  });

  it('ignores a finger, and does nothing on a touch screen or with reduced motion', async () => {
    screenWith((query) => query.includes('hover: hover'));
    const first = render(<PageGround />);
    movePointer('touch', 10, 10);
    await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    expect(ground(first.container)).not.toHaveAttribute('data-lit');
    first.unmount();

    for (const matches of [() => false, () => true]) {
      // No hover at all (a phone), then hover but with reduced motion asked for.
      screenWith(matches);
      const view = render(<PageGround />);
      movePointer('mouse', 10, 10);
      await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
      expect(ground(view.container)).not.toHaveAttribute('data-lit');
      view.unmount();
    }
  });
});
