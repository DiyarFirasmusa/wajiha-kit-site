import { describe, expect, it } from 'vitest';
import {
  buildRunFrames,
  eventKey,
  formatClock,
  isPicked,
  runClock,
  type RunEvent,
} from './run-frames';

const events: RunEvent[] = [
  { kind: 'user', text: 'Hi' },
  { kind: 'tool', text: 'Installed' },
  { kind: 'ask', question: 'What?', options: ['A', 'B'], picked: 1 },
  { kind: 'ready', title: 'Ready', text: 'Open it' },
];

describe('buildRunFrames', () => {
  it('starts with the opening message already sent, so the window is never empty', () => {
    const frames = buildRunFrames(events, true);
    expect(frames[0]?.shown).toBe(1);
    expect(frames.some((frame) => frame.typed !== '')).toBe(false);
  });

  it('types a message key by key on the later passes, then sends it', () => {
    const frames = buildRunFrames(events, false);
    const typed = frames.filter((frame) => frame.typed !== '').map((frame) => frame.typed);
    expect(typed).toEqual(['H', 'Hi', 'Hi']);
    expect(frames.find((frame) => frame.shown === 1)?.typed).toBe('');
  });

  it('thinks before a tool and before the result, but not before a question', () => {
    const frames = buildRunFrames(events, true);
    const thinkingBefore = frames.filter((frame) => frame.thinking).map((frame) => frame.shown);
    expect(thinkingBefore).toEqual([1, 3]);
  });

  it('shows a question, then picks its answer', () => {
    const frames = buildRunFrames(events, true);
    const asked = frames.filter((frame) => frame.shown === 3 && !frame.thinking);
    expect(asked.map((frame) => frame.picked)).toEqual([false, true]);
  });

  it('ends with every event shown', () => {
    const frames = buildRunFrames(events, true);
    expect(frames.at(-1)?.shown).toBe(events.length);
  });
});

describe('run helpers', () => {
  it('counts the clock in whole seconds from the start of the run', () => {
    const clock = runClock([
      { shown: 1, picked: false, typed: '', thinking: false, ms: 600 },
      { shown: 1, picked: false, typed: '', thinking: false, ms: 900 },
      { shown: 2, picked: false, typed: '', thinking: false, ms: 0 },
    ]);
    expect(clock).toEqual([0, 0, 1]);
    expect(formatClock(65)).toBe('1:05');
  });

  it('keeps earlier answers picked and picks the last one only when its still says so', () => {
    const waiting = { shown: 3, picked: false, typed: '', thinking: false, ms: 0 };
    expect(isPicked(waiting, 1)).toBe(true);
    expect(isPicked(waiting, 2)).toBe(false);
    expect(isPicked({ ...waiting, picked: true }, 2)).toBe(true);
  });

  it('gives every event of a run its own key', () => {
    const keys = events.map(eventKey);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
