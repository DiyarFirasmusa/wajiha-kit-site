import { describe, expect, it } from 'vitest';
import { roadPath, roadProgress, type Box, type Point, type RoadInput } from './road-path';

const win = (left: number): Box => ({ top: 400, bottom: 600, left, right: left + 300 });

// Two rows of three, left to right on top and right to left below (the left-to-right layout).
const ltr: RoadInput = {
  dots: [
    { x: 150, y: 300 },
    { x: 500, y: 300 },
    { x: 850, y: 300 },
    { x: 850, y: 650 },
    { x: 500, y: 650 },
    { x: 150, y: 650 },
  ],
  words: [{ top: 320, bottom: 380, left: 750, right: 950 }],
  windows: [win(700), win(350), win(0)],
};

const flipPoint = (p: Point, width: number): Point => ({ x: width - p.x, y: p.y });
const flipBox = (b: Box, width: number): Box => ({
  ...b,
  left: width - b.right,
  right: width - b.left,
});

/** The same layout seen in right-to-left: every x mirrored. */
function mirror({ dots, words, windows }: RoadInput, width: number): RoadInput {
  const [a, b, c, d, e, f] = dots;
  const [w4, w5, w6] = windows;
  return {
    dots: [
      flipPoint(a, width),
      flipPoint(b, width),
      flipPoint(c, width),
      flipPoint(d, width),
      flipPoint(e, width),
      flipPoint(f, width),
    ],
    words: words.map((w) => flipBox(w, width)),
    windows: [flipBox(w4, width), flipBox(w5, width), flipBox(w6, width)],
  };
}

describe('roadPath', () => {
  it('starts before the first number and ends past the last one', () => {
    const road = roadPath(ltr);
    expect(road.d.startsWith('M104 300 L150 300')).toBe(true);
    expect(road.d.endsWith('L104 650')).toBe(true);
    expect(road.begin).toEqual({ x: 104, y: 300 });
  });

  it('puts six arrowheads on it, the first two on your stretch', () => {
    const road = roadPath(ltr);
    expect(road.heads).toHaveLength(6);
    expect(road.heads.map((head) => head.yours)).toEqual([true, true, false, false, false, false]);
    expect(road.heads[4]).toMatchObject({ x: 325, turn: 90 });
  });

  it('runs the other way in right-to-left', () => {
    const road = roadPath(mirror(ltr, 1000));
    expect(road.begin.x).toBe(1000 - 104);
    expect(road.heads[0]?.turn).toBe(180);
    expect(road.heads[4]?.x).toBe(1000 - 325);
  });

  it('colours from your last step down to Claude first one', () => {
    const road = roadPath(ltr);
    expect(road.from).toBe(300);
    expect(road.to).toBe(650);
  });
});

describe('roadProgress', () => {
  it('is 0 before the span, 1 after it, and in between along it', () => {
    expect(roadProgress(0, 100, 300)).toBe(0);
    expect(roadProgress(200, 100, 300)).toBe(0.5);
    expect(roadProgress(900, 100, 300)).toBe(1);
  });
});
