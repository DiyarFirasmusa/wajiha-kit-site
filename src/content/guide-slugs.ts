// The guide's slugs: small and synchronous, so the redirect, the sitemap and every loader can find a page without
// loading any of the guide's words.
//   - Slugs are lowercase ASCII kebab-case and stable: a skill or agent is its kit name, a check is its hook
//     event in kebab-case ("pre-tool-use"). A rule file's slug is its path, the live site's address: its group
//     and its name joined with "/" ("website/performance"; dashboard/variants/next/routing.md is
//     "dashboard/next/routing"), so a rule page is /rules/<group>/<name>/ with one or two group segments.
import type { GuideKind } from './guide-types';
import { agentNames, hookEvents, ruleGroups, skillNames } from './kit/plugin';
import type { HookEvent } from './text/types';

export interface RuleFileRef {
  slug: string;
  group: string;
  file: string;
}

/** "dashboard/variants/next" + "routing.md" is "dashboard/next/routing". */
export function ruleSlug(group: string, file: string): string {
  return `${group.replace('/variants', '')}/${file.replace(/\.md$/, '')}`;
}

/** How many path segments a rule slug can have: a group of one or two segments, then the name. */
export const RULE_SEGMENTS: readonly number[] = [2, 3];

/** "PreToolUse" is "pre-tool-use". */
export function checkSlug(event: HookEvent): string {
  return event.replace(/(?!^)([A-Z])/g, '-$1').toLowerCase();
}

export const RULES: readonly RuleFileRef[] = ruleGroups.flatMap(({ group, names }) =>
  names.map((file) => ({ slug: ruleSlug(group, file), group, file })),
);

export const SLUGS: Record<GuideKind, readonly string[]> = {
  skills: skillNames,
  agents: agentNames,
  rules: RULES.map((rule) => rule.slug),
  checks: hookEvents.map(checkSlug),
};

/** The event a check slug names. */
export function eventOfCheck(slug: string): HookEvent | undefined {
  return hookEvents.find((event) => checkSlug(event) === slug);
}

/** The rule file a rule slug names. */
export function ruleOf(slug: string): RuleFileRef | undefined {
  return RULES.find((rule) => rule.slug === slug);
}
