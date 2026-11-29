import { act, render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { REST_AFTER_MS, useAlive } from './use-alive';
import { clipboardText, useCopy } from './use-copy';
import { nextInCycle, useCycle } from './use-cycle';
import { tabAfterKey, useTabs } from './use-tabs';

describe('useCycle', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('walks 1, 2, 3 and back to 1 while alive', () => {
    const { result } = renderHook(() => useCycle(3, true, 1000));
    expect(result.current.on).toBe(1);
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.on).toBe(2);
    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.on).toBe(1);
    expect(nextInCycle(4, 4)).toBe(1);
  });

  it('stands still while not alive', () => {
    const { result } = renderHook(() => useCycle(3, false, 1000));
    act(() => vi.advanceTimersByTime(5000));
    expect(result.current.on).toBe(1);
  });

  it('holds what the visitor points at, and walks on from there after', () => {
    const { result } = renderHook(() => useCycle(4, true, 1000));
    act(() => result.current.hold(3));
    act(() => vi.advanceTimersByTime(5000));
    expect(result.current.on).toBe(3);
    act(() => result.current.release());
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.on).toBe(4);
  });
});

describe('tabAfterKey', () => {
  it('follows the arrow on screen, mirrored in right-to-left', () => {
    expect(tabAfterKey('ArrowRight', 0, 3, false)).toBe(1);
    expect(tabAfterKey('ArrowRight', 0, 3, true)).toBe(2);
    expect(tabAfterKey('ArrowLeft', 0, 3, false)).toBe(2);
    expect(tabAfterKey('Home', 2, 3, false)).toBe(0);
    expect(tabAfterKey('End', 0, 3, false)).toBe(2);
    expect(tabAfterKey('a', 0, 3, false)).toBeNull();
  });
});

function Tabs() {
  const tabs = useTabs(3);
  return (
    <div role="tablist">
      {['One', 'Two', 'Three'].map((name, index) => (
        <button
          key={name}
          ref={tabs.tabRef(index)}
          type="button"
          role="tab"
          aria-selected={tabs.selected === index}
          tabIndex={tabs.selected === index ? 0 : -1}
          onClick={() => tabs.select(index)}
          onKeyDown={tabs.onKeyDown}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

describe('useTabs', () => {
  it('selects with a press and moves focus with the arrows', async () => {
    const user = userEvent.setup();
    render(<Tabs />);
    await user.click(screen.getByRole('tab', { name: 'Two' }));
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveAttribute('tabindex', '0');
  });
});

describe('useCopy', () => {
  it('drops the invisible direction marks before copying', () => {
    const isolate = String.fromCharCode(0x2066);
    const pop = String.fromCharCode(0x2069);
    expect(clipboardText(`${isolate}claude plugin${pop}`)).toBe('claude plugin');
  });

  it('says it copied, then goes back to idle', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const { result } = renderHook(() => useCopy());
    await act(() => result.current.copy('hello'));
    expect(writeText).toHaveBeenCalledWith('hello');
    expect(result.current.status).toBe('done');
    act(() => vi.advanceTimersByTime(2200));
    expect(result.current.status).toBe('idle');
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('selects the words when the clipboard is refused', async () => {
    vi.stubGlobal('navigator', {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error('no')) },
    });
    const words = document.createElement('p');
    words.textContent = 'copy me';
    document.body.append(words);
    const { result } = renderHook(() => useCopy());
    await act(() => result.current.copy('copy me', words));
    expect(result.current.status).toBe('failed');
    expect(getSelection()?.toString()).toBe('copy me');
    vi.unstubAllGlobals();
  });
});

describe('useAlive', () => {
  let seen: (visible: boolean) => void = () => undefined;

  beforeEach(() => {
    vi.useFakeTimers();
    class FakeObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = '0px';
      readonly scrollMargin = '0px';
      readonly thresholds: readonly number[] = [];
      private readonly callback: IntersectionObserverCallback;
      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
      }
      observe(target: Element): void {
        seen = (visible) => {
          const rect = target.getBoundingClientRect();
          const entry: IntersectionObserverEntry = {
            target,
            isIntersecting: visible,
            intersectionRatio: visible ? 1 : 0,
            boundingClientRect: rect,
            intersectionRect: rect,
            rootBounds: null,
            time: 0,
          };
          this.callback([entry], this);
        };
      }
      unobserve(): void {}
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
      disconnect(): void {
        seen = () => undefined;
      }
    }
    vi.stubGlobal('IntersectionObserver', FakeObserver);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function Part({ rest }: { rest: boolean }) {
    const { ref, alive } = useAlive<HTMLElement>({ rest });
    return <section ref={ref} data-testid="part" data-alive={alive ? '' : undefined} />;
  }

  it('is alive on screen, rests after nine quiet seconds and wakes on a scroll', () => {
    render(<Part rest />);
    const part = screen.getByTestId('part');
    expect(part).not.toHaveAttribute('data-alive');
    act(() => seen(true));
    expect(part).toHaveAttribute('data-alive');
    act(() => vi.advanceTimersByTime(REST_AFTER_MS));
    expect(part).not.toHaveAttribute('data-alive');
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(part).toHaveAttribute('data-alive');
    act(() => seen(false));
    expect(part).not.toHaveAttribute('data-alive');
  });

  it('never rests when asked not to', () => {
    render(<Part rest={false} />);
    act(() => seen(true));
    act(() => vi.advanceTimersByTime(REST_AFTER_MS * 3));
    expect(screen.getByTestId('part')).toHaveAttribute('data-alive');
  });
});
