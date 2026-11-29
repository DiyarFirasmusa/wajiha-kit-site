import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithI18n } from '@/test/render';
import { SelectionCopy } from './selection-copy';

function Page() {
  const main = useRef<HTMLElement>(null);
  return (
    <>
      <main ref={main}>
        <p>Build the customers table</p>
        <input aria-label="field" defaultValue="typed words" />
      </main>
      <p>Outside words</p>
      <SelectionCopy scope={main} />
    </>
  );
}

/** Selects the text of an element and lets go of the pointer, as a visitor does. */
async function selectWords(element: Element): Promise<void> {
  const range = document.createRange();
  range.selectNodeContents(element);
  window.getSelection()?.removeAllRanges();
  window.getSelection()?.addRange(range);
  document.dispatchEvent(new MouseEvent('pointerup'));
  await act(() => new Promise((resolve) => setTimeout(resolve, 20)));
}

describe('SelectionCopy', () => {
  const writeText = vi.fn((_text: string) => Promise.resolve());

  beforeEach(() => {
    // jsdom measures nothing: give every range a box, as a browser would.
    Object.defineProperty(Range.prototype, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ left: 100, top: 200, width: 80, height: 20 }),
    });
  });

  afterEach(() => {
    window.getSelection()?.removeAllRanges();
    Reflect.deleteProperty(Range.prototype, 'getBoundingClientRect');
  });

  it('shows nothing until words are selected', () => {
    renderWithI18n(<Page />);
    expect(screen.queryByRole('button', { name: 'Copy' })).toBeNull();
  });

  it('rises over words selected in the page, copies them and says so', async () => {
    const user = userEvent.setup();
    // After setup: user-event puts its own clipboard in place.
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
    renderWithI18n(<Page />);
    await selectWords(screen.getByText('Build the customers table'));
    const pill = screen.getByRole('button', { name: 'Copy' });
    expect(pill.style.getPropertyValue('--sel-x')).toBe('140px');
    expect(pill.style.getPropertyValue('--sel-y')).toBe('200px');

    await user.click(pill);
    expect(writeText).toHaveBeenCalledWith('Build the customers table');
    expect(await screen.findByRole('button', { name: 'Copied ✓' })).toBeVisible();
  });

  it('speaks the page language', async () => {
    renderWithI18n(<Page />, 'ar');
    await selectWords(screen.getByText('Build the customers table'));
    expect(screen.getByRole('button', { name: 'انسخ' })).toBeVisible();
  });

  it('leaves words outside the page main alone, and goes away with Escape', async () => {
    const user = userEvent.setup();
    renderWithI18n(<Page />);
    await selectWords(screen.getByText('Outside words'));
    expect(screen.queryByRole('button', { name: 'Copy' })).toBeNull();

    await selectWords(screen.getByText('Build the customers table'));
    expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('button', { name: 'Copy' })).toBeNull();
  });
});
