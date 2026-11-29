// The safety checks list (with the demo's real verdicts) and one check's page.
import type { Locale } from '@/shared/lib/i18n/languages';
import { checkSlug, eventOfCheck } from '../guide-slugs';
import type { CheckEntry, CheckListing, GuardList, Verdict } from '../guide-types';
import { hookScripts } from '../kit/plugin-details';
import { hookRuns } from '../kit/reference';
import { verdicts } from '../kit/verdicts';
import { gate, guards, hookEffects, limits } from '../text/guide/checks';
import { hookPurpose } from '../text/guide/purpose';
import { content } from '../text/index';
import { githubBlob, HOOK_ORDER, pick } from './lookups';

function guardLists(locale: Locale): GuardList[] {
  return guards.map(({ title, script, items }) => ({
    title: pick(title, locale),
    script,
    items: items.map((item) => pick(item, locale)),
  }));
}

/** Each demo command with the shipped guard's real answer, from the build. */
function demoVerdicts(locale: Locale): Verdict[] {
  const words = content[locale].gate;
  return verdicts.map(({ id, command, denied, reason }) => ({
    id,
    command,
    denied,
    reason: reason || words.quiet,
    note: words.notes[id],
  }));
}

export function buildCheckListing(locale: Locale): CheckListing {
  const { session, gate: words } = content[locale];
  return {
    moments: HOOK_ORDER.map((event) => ({
      target: { kind: 'checks', slug: checkSlug(event) },
      name: session.events[event][0],
      about: session.events[event][2],
      event,
      text: session.events[event][1],
      effect: pick(hookEffects[event], locale),
      scripts: hookScripts[event] ?? [],
    })),
    guards: guardLists(locale),
    gateWords: {
      title: words.title,
      lead: words.lead,
      commands: words.commands,
      waiting: words.waiting,
      denied: words.denied,
      allowed: words.allowed,
      after: words.after,
    },
    verdicts: demoVerdicts(locale),
    gateSteps: gate.map((step) => pick(step, locale)),
    limits: limits.map((limit) => pick(limit, locale)),
  };
}

/** A script's own description, as written at the top of its file: wrapped lines joined back into paragraphs. */
export function unwrapAbout(about: string): string {
  return about
    .replace(/\r/g, '')
    .trim()
    .replace(/([^\n])\n[ \t]*(?=[^\n])/g, '$1 ')
    .replace(/^[ \t]+/gm, '');
}

/** One check's page; undefined for a slug that names no check. */
export function buildCheck(slug: string, locale: Locale): CheckEntry | undefined {
  const event = eventOfCheck(slug);
  if (event === undefined) {
    return undefined;
  }
  return {
    slug,
    event,
    effect: pick(hookEffects[event], locale),
    why: pick(hookPurpose[event], locale),
    does: content[locale].session.events[event][1],
    runs: hookRuns(event).map(({ script, matcher, timeout, about }) => ({
      script,
      matcher,
      timeout,
      about: unwrapAbout(about),
      githubUrl: githubBlob(`plugins/wajiha-kit/scripts/${script}`),
    })),
    guards: event === 'PreToolUse' ? guardLists(locale) : [],
    gateSteps: event === 'Stop' ? gate.map((step) => pick(step, locale)) : [],
  };
}
