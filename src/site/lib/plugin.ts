import type { Facts, HookEvent } from '../content/types.ts';
// The kit's facts for the pages, read from the kit at build time by scripts/kit-data.ts (from plugin.node.ts) and
// kept in ../generated/kit.json, so this file runs in the browser as well as on the server.
import kit from '../generated/kit.json';

export const version: string = kit.version;
export const facts: Facts = kit.facts as Facts;
export const skillNames: string[] = kit.skillNames;
export const agentNames: string[] = kit.agentNames;
export const hookEvents = kit.hookEvents as HookEvent[];
export const ruleGroups: { group: string; names: string[] }[] = kit.ruleGroups;
export const manualSkills = new Set<string>(kit.manualSkills);

export const REPO = 'DiyarFirasmusa/wajiha-kit';
export const REPO_URL = `https://github.com/${REPO}`;
export const INSTALL_COMMANDS = [
  `/plugin marketplace add ${REPO}`,
  '/plugin install wajiha-kit@wajiha-kit',
  '/wajiha-kit:setup',
];
