export interface Point {
  x: number;
  y: number;
}

/** A box measured relative to the road's own container. */
export interface Box {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

/** What the road is drawn from: the six numbers, the words of the third step, the windows of steps 4 to 6. */
export interface RoadInput {
  dots: readonly [Point, Point, Point, Point, Point, Point];
  /** The words (title and text) of the third step. */
  words: readonly Box[];
  windows: readonly [Box, Box, Box];
}

export interface RoadHead {
  x: number;
  y: number;
  turn: number;
  /** On your stretch (steps 1 to 3) or Claude's (4 to 6): the colour follows. */
  yours: boolean;
}

export interface Road {
  d: string;
  begin: Point;
  end: Point;
  heads: RoadHead[];
  /** The y where your colour ends and Claude's begins (the gradient's two ends). */
  from: number;
  to: number;
}

const round = (value: number): number => Math.round(value * 10) / 10;

function wave(p: Point, q: Point, up: number): string {
  const m = (p.x + q.x) / 2;
  return `C${round((p.x + m) / 2)} ${round(p.y + up)} ${round((m + q.x) / 2)} ${round(q.y + up)} ${round(q.x)} ${round(q.y)}`;
}

/**
 * "How it works" in two rows of three, joined by ONE line that is never cut: it starts at a dot before your first
 * step, runs through your three steps, turns round the end of the third one's words, crosses to the lane between
 * Claude's second and third windows, goes down it, under the windows into Claude's first number, and on through
 * Claude's steps to an arrowhead. Curves only. The old site's client/road.ts, as a pure function of measured boxes.
 * Works in both directions: the side is read from where the third number sits.
 */
export function roadPath({ dots, words, windows }: RoadInput): Road {
  const [a, b, c, d4, e, f] = dots;
  const [win4, win5, win6] = windows;
  const side = c.x < a.x ? -1 : 1;
  const textEdge =
    side < 0 ? Math.min(...words.map((w) => w.left)) : Math.max(...words.map((w) => w.right));
  const textBottom = Math.max(...words.map((w) => w.bottom));
  const out = textEdge + side * 18;
  const lane = (side < 0 ? win5.right + win6.left : win5.left + win6.right) / 2;
  const mid = (textBottom + win4.top) / 2;
  const under = win4.bottom + 14;
  const side3 = (c.y + textBottom) / 2;
  const laneTop = win4.top + 26;
  const laneEnd = win4.bottom - 6;
  const begin = { x: a.x - side * 46, y: a.y };
  const end = { x: f.x - side * 46, y: f.y };
  const third = (laneEnd - laneTop) / 3;

  const d = [
    `M${round(begin.x)} ${round(begin.y)} L${round(a.x)} ${round(a.y)}`,
    wave(a, b, -18),
    wave(b, c, -18),
    `C${round(c.x + side * 30)} ${round(c.y)} ${round(out)} ${round(c.y + 18)} ${round(out)} ${round(side3)}`,
    `C${round(out)} ${round(mid + 14)} ${round(lane)} ${round(mid - 14)} ${round(lane)} ${round(laneTop)}`,
    `C${round(lane + 7)} ${round(laneTop + third)} ${round(lane - 7)} ${round(laneTop + third * 2)} ${round(lane)} ${round(laneEnd)}`,
    `C${round(lane)} ${round(under + 22)} ${round(d4.x)} ${round(under - 18)} ${round(d4.x)} ${round(d4.y)}`,
    wave(d4, e, 18),
    wave(e, f, 18),
    `L${round(end.x)} ${round(end.y)}`,
  ].join(' ');

  const stretch = (p: Point, q: Point, yours: boolean): RoadHead => ({
    x: round((p.x + q.x) / 2),
    y: round((p.y + q.y) / 2 + (yours ? -13.5 : 13.5)),
    turn: q.x < p.x ? 180 : 0,
    yours,
  });
  const heads = [
    stretch(a, b, true),
    stretch(b, c, true),
    stretch(d4, e, false),
    stretch(e, f, false),
    { x: round(lane), y: round((laneTop + laneEnd) / 2), turn: 90, yours: false },
    { x: round(end.x - 2 * side), y: round(end.y), turn: side > 0 ? 180 : 0, yours: false },
  ];

  return { d, begin, end, heads, from: c.y, to: d4.y };
}

/** How far the road is drawn (0..1) for a scroll position: from your first number low on the screen to Claude's last a little above the middle. */
export function roadProgress(scrollY: number, from: number, to: number): number {
  return Math.min(1, Math.max(0, (scrollY - from) / Math.max(1, to - from)));
}
