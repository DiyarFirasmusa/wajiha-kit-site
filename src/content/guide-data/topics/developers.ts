// Builds /developers from src/content/text/guide/developers.ts: code in backticks becomes code segments, a long
// paragraph is read as short ones (two sentences each), and a point's first sentence is its lead.
import type { Locale } from '@/shared/lib/i18n/languages';
import { ruleSlug } from '../../guide-slugs';
import { REPO_URL } from '../../kit/plugin';
import type { Bilingual } from '../../text/catalogue';
import { developers as d } from '../../text/guide/developers';
import type { DevelopersTopic, Point, Rich } from '../../topics/developers';
import { need, pick } from '../lookups';

const CODE = /`([^`]+)`/;
const SENTENCE_END = /(?<=[.؟!])\s+/;
const FIRST_SENTENCE_END = /(?<=[.؟!])\s/;
const SENTENCES_PER_PARAGRAPH = 2;

/** "Run `npm run check` now" is plain, code, plain. Empty runs are left out. */
export function rich(text: string): Rich {
  // split() with one capture group alternates plain text and the captured code.
  return text
    .split(CODE)
    .map((part, index) => ({ text: part, code: index % 2 === 1 }))
    .filter(({ text: part }) => part !== '');
}

/** A long paragraph as short ones: two sentences each. */
export function paragraphs(text: string): Rich[] {
  const sentences = text.split(SENTENCE_END);
  const out: Rich[] = [];
  for (let at = 0; at < sentences.length; at += SENTENCES_PER_PARAGRAPH) {
    out.push(rich(sentences.slice(at, at + SENTENCES_PER_PARAGRAPH).join(' ')));
  }
  return out;
}

/** The first sentence is the point, the rest is the detail. */
export function point(text: string): Point {
  const at = text.search(FIRST_SENTENCE_END);
  if (at < 0) {
    return { lead: rich(text), rest: [] };
  }
  return { lead: rich(text.slice(0, at)), rest: rich(text.slice(at + 1)) };
}

export function buildDevelopers(locale: Locale): DevelopersTopic {
  const say = (text: Bilingual) => pick(text, locale);
  const richOf = (text: Bilingual) => rich(say(text));
  return {
    quick: need(d.terminal.commands[0], 'first install command'),
    who: {
      title: say(d.who.title),
      lead: say(d.who.lead),
      items: d.who.items.map(({ name, text }) => ({ name: richOf(name), text: richOf(text) })),
    },
    tidy: {
      title: say(d.tidy.title),
      items: d.tidy.items.map((item) => point(say(item))),
      limits: richOf(d.tidy.limits),
      see: richOf(d.tidy.see),
      rules: ['naming.md', 'quality-bar.md'].map((file) => ({
        name: file,
        target: { kind: 'rules', slug: ruleSlug('shared', file) },
      })),
    },
    existing: {
      title: say(d.existing.title),
      text: richOf(d.existing.text),
      messy: richOf(d.existing.messy),
      messyLink: say(d.existing.messyLink),
      refactor: { kind: 'page', id: 'refactor' },
    },
    terminal: {
      title: say(d.terminal.title),
      lead: say(d.terminal.lead),
      commands: [...d.terminal.commands],
      needs: richOf(d.terminal.needs),
      note: richOf(d.terminal.note),
    },
    safe: {
      title: say(d.safe.title),
      paragraphs: [...paragraphs(say(d.safe.text)), ...paragraphs(say(d.safe.undo))],
      commands: [...d.safe.commands],
    },
    setup: {
      title: say(d.setup.title),
      lead: say(d.setup.lead),
      kinds: d.setup.kinds.map(richOf),
      scope: richOf(d.setup.scope),
      keep: richOf(d.setup.keep),
      detects: richOf(d.setup.detects),
      writes: d.setup.writes.map(([path, text]) => ({ path, text: richOf(text) })),
      approval: paragraphs(say(d.setup.approval)),
      own: richOf(d.setup.own),
    },
    backend: {
      title: say(d.backend.title),
      text: richOf(d.backend.text),
      auth: richOf(d.backend.auth),
    },
    checks: {
      title: say(d.checks.title),
      lead: say(d.checks.lead),
      items: d.checks.items.map((item) => point(say(item))),
      limits: richOf(d.checks.limits),
      page: { kind: 'page', id: 'checks' },
    },
    more: {
      title: say(d.more.title),
      paragraphs: paragraphs(say(d.more.text)),
      modes: { kind: 'page', id: 'modes' },
      settings: { kind: 'page', id: 'configuration' },
      changelog: { kind: 'page', id: 'changelog' },
      readmeUrl: `${REPO_URL}/blob/main/plugins/wajiha-kit/README.md`,
      examplesUrl: `${REPO_URL}/tree/main/examples`,
    },
  };
}
