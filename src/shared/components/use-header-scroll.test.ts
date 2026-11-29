import { describe, expect, it } from 'vitest';
import { readingSection, scrollProgress } from './use-header-scroll';

describe('readingSection', () => {
  const parts = (...tops: number[]) => tops.map((top, index) => ({ id: `part${index}`, top }));

  it('is nothing above the first part', () => {
    expect(readingSection(parts(500, 1500), 1000)).toBeUndefined();
  });

  it('is the last part whose top passed 40% of the screen', () => {
    expect(readingSection(parts(400, 1500), 1000)).toBe('part0');
    expect(readingSection(parts(-900, 120, 900), 1000)).toBe('part1');
    expect(readingSection(parts(-3000, -2000, -100), 1000)).toBe('part2');
  });

  it('is nothing when the page has none of the parts', () => {
    expect(readingSection([], 1000)).toBeUndefined();
  });
});

describe('scrollProgress', () => {
  it('runs from 0 at the top to 1 at the end', () => {
    expect(scrollProgress(0, 3000, 1000)).toBe(0);
    expect(scrollProgress(1000, 3000, 1000)).toBe(0.5);
    expect(scrollProgress(2000, 3000, 1000)).toBe(1);
  });

  it('stays within 0 and 1 (overscroll on phones) and is 0 for a page that does not scroll', () => {
    expect(scrollProgress(-40, 3000, 1000)).toBe(0);
    expect(scrollProgress(2400, 3000, 1000)).toBe(1);
    expect(scrollProgress(0, 800, 1000)).toBe(0);
  });
});
