import type { VerdictId } from '../content/types.ts';
// The safety check's answers, from the shipped guard run at build time by scripts/kit-data.ts (verdicts.node.ts).
import kit from '../generated/kit-details.json';

export interface Verdict {
  id: VerdictId;
  command: string;
  denied: boolean;
  reason: string;
}

export const verdicts = kit.verdicts as Verdict[];
