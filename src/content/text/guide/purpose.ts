import type { Bilingual } from '../catalogue.ts';

/** Why a piece of the kit exists, and when it is the right one. Written from its source file. */
export interface Purpose {
  why: Bilingual;
  when: Bilingual;
}

export { skillPurpose } from './purpose-skills.ts';
export { agentPurpose } from './purpose-agents.ts';
export { hookPurpose, rulePurpose } from './purpose-rules.ts';
