// The words of /modes: the modes in their two groups (what each is, why it exists and what the safety checks
// hold), the mode commands, and the two report styles as the kit ships them. Loaded on demand, in the page language.
import type { Locale } from '@/shared/lib/i18n/languages';
import { getKitFiles } from '../guide';
import type { GuideTarget, SourceFile } from '../guide-types';

export interface ModeItem {
  name: string;
  text: string;
  why: string;
  held: string;
}

export interface ModeGroup {
  /** The section's anchor: its title in the page language, as the live site wrote it. */
  id: string;
  title: string;
  lead: string;
  modes: ModeItem[];
}

export interface ModesTopic {
  commands: readonly string[];
  groups: ModeGroup[];
  skill: GuideTarget;
  settings: GuideTarget;
  /** The two output styles, in the order the page shows them. */
  reports: { source: SourceFile; label: string }[];
}

/** The kit's two report styles, by their path in the kit. */
export const REPORT_FILES = [
  'plugins/wajiha-kit/output-styles/frontend-report.md',
  'plugins/wajiha-kit/output-styles/audit-report.md',
] as const;

export async function getModes(locale: Locale): Promise<ModesTopic> {
  const [{ buildModes }, files] = await Promise.all([
    import('../guide-data/topics/modes'),
    getKitFiles([...REPORT_FILES]),
  ]);
  return buildModes(locale, files);
}
