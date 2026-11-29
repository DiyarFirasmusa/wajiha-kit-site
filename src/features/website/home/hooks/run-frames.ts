/** One thing that appears in the opening chat, in the order it happens (its words already translated). */
export type RunEvent =
  | { kind: 'user'; text: string; command?: boolean }
  | { kind: 'claude'; text: string }
  | { kind: 'tool'; text: string; run?: string; out?: string }
  | { kind: 'ask'; question: string; options: readonly string[]; picked: number }
  | { kind: 'visual'; show: 'plan' | 'todo' | 'build' }
  | { kind: 'ready'; title: string; text: string };

/** One still of the run: how many events show, what is typed, and how long the still lasts. */
export interface RunFrame {
  /** How many events are on screen (the first `shown` of the list). */
  shown: number;
  /** The last shown event is a question whose answer is picked. */
  picked: boolean;
  /** Words being typed into the box. */
  typed: string;
  /** Claude is working on the next event (the "Working…" line). */
  thinking: boolean;
  ms: number;
}

const TYPE_MS = 32;
const SENT_MS = 380;
const THINK_MS = { claude: 900, visual: 900, ready: 900, tool: 650 } as const;
const ASK_MS = 1300;
const PICK_MS = 800;
const READ_MS = { ready: 6200, visual: 3200, other: 450 } as const;
const START_MS = 600;

function still(shown: number, ms: number, extra: Partial<RunFrame> = {}): RunFrame {
  return { shown, picked: false, typed: '', thinking: false, ms, ...extra };
}

/**
 * The whole run as a list of stills, played one after another (client/life.ts of the old site, as data).
 * A message from you is typed into the box one key at a time and sent; Claude thinks before each of its lines;
 * a question waits, then its answer is picked. `opening`: the first message is already sent, so the window never
 * starts as an empty box.
 */
export function buildRunFrames(events: readonly RunEvent[], opening: boolean): RunFrame[] {
  const frames: RunFrame[] = [still(opening ? 1 : 0, START_MS)];
  events.forEach((event, index) => {
    if (opening && index === 0) {
      return;
    }
    if (event.kind === 'user') {
      for (let n = 1; n <= event.text.length; n += 1) {
        frames.push(still(index, TYPE_MS, { typed: event.text.slice(0, n) }));
      }
      frames.push(still(index, SENT_MS, { typed: event.text }));
    } else if (event.kind !== 'ask') {
      frames.push(still(index, THINK_MS[event.kind], { thinking: true }));
    }
    if (event.kind === 'ask') {
      frames.push(still(index + 1, ASK_MS));
      frames.push(still(index + 1, PICK_MS, { picked: true }));
      return;
    }
    const read =
      event.kind === 'ready'
        ? READ_MS.ready
        : event.kind === 'visual'
          ? READ_MS.visual
          : READ_MS.other;
    frames.push(still(index + 1, read));
  });
  return frames;
}

/** Seconds since the run started, at each still: the clock in the console's header. */
export function runClock(frames: readonly RunFrame[]): number[] {
  let elapsed = 0;
  return frames.map((frame) => {
    const seconds = Math.floor(elapsed / 1000);
    elapsed += frame.ms;
    return seconds;
  });
}

/** "1:05" */
export function formatClock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

/** Whether the answer of the question at `index` shows as picked in this still. */
export function isPicked(frame: RunFrame, index: number): boolean {
  return index < frame.shown - 1 || (index === frame.shown - 1 && frame.picked);
}

/** A key for an event of the run: its kind and its words (each event of the run says something different). */
export function eventKey(event: RunEvent): string {
  switch (event.kind) {
    case 'ask':
      return `ask:${event.question}`;
    case 'visual':
      return `visual:${event.show}`;
    case 'ready':
      return `ready:${event.title}`;
    default:
      return `${event.kind}:${event.text}`;
  }
}
