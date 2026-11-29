// The words of /refactor: the refactor-mode commands, what the first look measures and the phases, in the page
// language. Loaded on demand.
import type { Locale } from '@/shared/lib/i18n/languages';
import type { GuideTarget } from '../guide-types';

export interface RefactorTopic {
  steps: { command: string; text: string }[];
  measures: string[];
  phases: string[];
  /** Bugs found on the way: the lead of the phases. */
  note: string;
  exampleUrl: string;
  skill: GuideTarget;
}

export async function getRefactor(locale: Locale): Promise<RefactorTopic> {
  const { buildRefactor } = await import('../guide-data/topics/refactor');
  return buildRefactor(locale);
}
