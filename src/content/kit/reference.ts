// The kit's own files as the guide shows them, read at build time by scripts/kit-data.ts (from reference.node.ts).
import kit from '../../../.kit-data/kit-details.json';
import type { HookEvent } from '../text/types.ts';
import { refId } from './ref-id.ts';

export interface SkillReference {
  matches: string;
  argument: string | undefined;
  borrowed: { origin: string; licence: string } | undefined;
  files: string[];
  mentionedBy: string[];
}
export interface AgentReference {
  matches: string;
  effort: string;
  tools: string[];
  skills: string[];
}
export interface HookRun {
  script: string;
  matcher: string | undefined;
  timeout: number;
  about: string;
}

export const skillReference = kit.skillReference as unknown as Record<string, SkillReference>;
export const agentReference = kit.agentReference as Record<string, AgentReference>;
export const hookRuns = (event: HookEvent): HookRun[] =>
  (kit.hookRuns as unknown as Record<string, HookRun[]>)[event] ?? [];
export const templateJson = (profile: string, file: 'wajiha-kit.json' | 'settings.json'): string =>
  (kit.templateJson as Record<string, Record<string, string>>)[profile]?.[file] ?? '';

// Each file's HTML is its own chunk: a page loads only the files it shows (loadReferences in the route's loader).
const chunks = import.meta.glob<{ html: string }>('../../../.kit-data/ref/*.json', {
  import: 'default',
});

/** The HTML of the kit's files, by their path in the kit (plugins/wajiha-kit/... or CHANGELOG.md). */
export async function loadReferences(files: string[]): Promise<Record<string, string>> {
  const entries = await Promise.all(
    files.map(async (file) => {
      const load = chunks[`../../../.kit-data/ref/${refId(file)}.json`];
      if (!load) {
        throw new Error(`No HTML was made for ${file} (scripts/kit-data.ts).`);
      }
      return [file, (await load()).html] as const;
    }),
  );
  return Object.fromEntries(entries);
}
