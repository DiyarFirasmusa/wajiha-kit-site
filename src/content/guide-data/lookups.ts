// Small lookups the guide's page builders share. This folder is loaded on demand (src/content/guide.ts imports it
// dynamically), so the words of every entry stay out of the entry script.
import type { Locale } from '@/shared/lib/i18n/languages';
import { checkSlug } from '../guide-slugs';
import type { GuideLinkItem } from '../guide-types';
import { hookEvents, REPO_URL } from '../kit/plugin';
import { agents, skillGroups, type Bilingual } from '../text/catalogue';
import { content } from '../text/index';
import type { HookEvent } from '../text/types';

export const pick = (text: Bilingual, locale: Locale): string => text[locale];

/** The checks in the order a session meets them (the guide's own list), limited to what the kit ships. */
export const HOOK_ORDER: readonly HookEvent[] = (
  Object.keys(content.en.session.events) as HookEvent[]
).filter((event) => hookEvents.includes(event));

/** The plugin file on GitHub. */
export const githubBlob = (path: string): string => `${REPO_URL}/blob/main/${path}`;

export function skillAbout(slug: string): Bilingual | undefined {
  return skillGroups.find(({ skills }) => slug in skills)?.skills[slug];
}

/** A link to a skill with the catalogue's line about it. */
export function skillLink(slug: string, locale: Locale): GuideLinkItem {
  const about = skillAbout(slug);
  return {
    target: { kind: 'skills', slug },
    name: slug,
    about: about ? pick(about, locale) : '',
  };
}

/** A link to a specialist with the catalogue's line about it. */
export function agentLink(slug: string, locale: Locale): GuideLinkItem {
  const about = agents[slug];
  return {
    target: { kind: 'agents', slug },
    name: slug,
    about: about ? pick(about, locale) : '',
  };
}

export function checkLink(event: HookEvent, locale: Locale): GuideLinkItem {
  return {
    target: { kind: 'checks', slug: checkSlug(event) },
    name: event,
    about: content[locale].session.events[event][0],
  };
}

/** A value every entry must have: a missing one stops the build with the list it is missing from. */
export function need<T>(value: T | undefined, what: string): T {
  if (value === undefined) {
    throw new Error(`The guide has no ${what}. Add it to src/content/text/.`);
  }
  return value;
}
