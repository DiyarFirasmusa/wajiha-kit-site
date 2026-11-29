// The guide's slugs: small and synchronous, so the redirect, the sitemap and every loader can find a page without
// loading any of the guide's words.
//   - Slugs are lowercase ASCII kebab-case and stable: a skill or agent is its kit name, a rule file is
//     "<group>-<name>" (dashboard/variants/next/routing.md is "dashboard-next-routing"), a check is its hook
//     event in kebab-case ("pre-tool-use").
import type { GuideKind } from './guide-types';
import { agentNames, hookEvents, ruleGroups, skillNames } from './kit/plugin';
import type { HookEvent } from './text/types';

export interface RuleFileRef {
  slug: string;
  group: string;
  file: string;
}

/** "dashboard/variants/next" + "routing.md" is "dashboard-next-routing". */
export function ruleSlug(group: string, file: string): string {
  return `${group.replace('/variants', '').replaceAll('/', '-')}-${file.replace(/\.md$/, '')}`;
}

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
