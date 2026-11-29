// The words of /developers, in the page language. The text marks code with backticks; it arrives here already cut
// into segments (plain or code), so the page renders it without parsing or raw HTML.
import type { Locale } from '@/shared/lib/i18n/languages';
import type { GuideTarget } from '../guide-types';

/** A run of text: plain words, or code (a command, a file name) shown in the code font, left to right. */
export interface Segment {
  text: string;
  code: boolean;
}

/** A sentence or a paragraph, as runs of text. */
export type Rich = Segment[];

/** A point: its first sentence is the point (shown strong), the rest is the detail. */
export interface Point {
  lead: Rich;
  rest: Rich;
}

export interface NamedLink {
  name: string;
  target: GuideTarget;
}

export interface DevelopersTopic {
  /** The first install line, shown above everything. */
  quick: string;
  who: { title: string; lead: string; items: { name: Rich; text: Rich }[] };
  tidy: { title: string; items: Point[]; limits: Rich; see: Rich; rules: NamedLink[] };
  existing: { title: string; text: Rich; messy: Rich; messyLink: string; refactor: GuideTarget };
  terminal: { title: string; lead: string; commands: string[]; needs: Rich; note: Rich };
  safe: { title: string; paragraphs: Rich[]; commands: string[] };
  setup: {
    title: string;
    lead: string;
    kinds: Rich[];
    scope: Rich;
    keep: Rich;
    detects: Rich;
    writes: { path: string; text: Rich }[];
    approval: Rich[];
    own: Rich;
  };
  backend: { title: string; text: Rich; auth: Rich };
  checks: { title: string; lead: string; items: Point[]; limits: Rich; page: GuideTarget };
  more: {
    title: string;
    paragraphs: Rich[];
    modes: GuideTarget;
    settings: GuideTarget;
    changelog: GuideTarget;
    readmeUrl: string;
    examplesUrl: string;
  };
}

export async function getDevelopers(locale: Locale): Promise<DevelopersTopic> {
  const { buildDevelopers } = await import('../guide-data/topics/developers');
  return buildDevelopers(locale);
}
