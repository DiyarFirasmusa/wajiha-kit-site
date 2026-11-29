// Details of the kit's files for the guide, read at build time by scripts/kit-data.ts (from plugin-details.node.ts).
import kit from '../../../.kit-data/kit-details.json';
import type { ProfileId } from '../text/guide/projects.ts';

export interface RuleFile {
  key: string;
  name: string;
  /** Empty: it loads in every session. */
  paths: string[];
}
export interface AgentFacts {
  model: string;
  edits: boolean;
}

export const ruleFiles = kit.ruleFiles as Record<string, RuleFile[]>;
export const agentFacts = kit.agentFacts as Record<string, AgentFacts>;
export const hookScripts = kit.hookScripts as Record<string, string[]>;
/** The project types a skill is switched on for, from the settings setup installs. */
export const profilesOf = (skill: string): ProfileId[] =>
  (kit.profiles as Record<string, ProfileId[]>)[skill] ?? [];
