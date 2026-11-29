// Builds /modes from src/content/text/guide/modes.ts and the kit's report styles.
import type { Locale } from '@/shared/lib/i18n/languages';
import { modeCommands, modeGroups, modeHeld, modeWhy } from '../../text/guide/modes';
import { REPORT_FILES, type ModesTopic } from '../../topics/modes';
import { need, pick } from '../lookups';

/** "Modes for the whole project" is "modes-for-the-whole-project"; Arabic letters stay as they are. */
export const sectionId = (title: string): string => title.trim().toLowerCase().replace(/\s+/g, '-');

/** The report styles keep their English names in every language: they are the files' own titles. */
const REPORT_LABELS = ['Frontend report', 'Audit report'] as const;

export function buildModes(locale: Locale, files: Record<string, string>): ModesTopic {
  return {
    commands: modeCommands,
    groups: modeGroups.map(({ title, lead, modes }) => ({
      id: sectionId(pick(title, locale)),
      title: pick(title, locale),
      lead: pick(lead, locale),
      modes: modes.map(([name, text]) => ({
        name,
        text: pick(text, locale),
        why: pick(modeWhy[name], locale),
        held: pick(modeHeld[name], locale),
      })),
    })),
    skill: { kind: 'skills', slug: 'mode' },
    settings: { kind: 'page', id: 'configuration' },
    reports: REPORT_FILES.map((file, index) => ({
      label: REPORT_LABELS[index] ?? file,
      source: {
        file,
        name: file.split('/').at(-1) ?? file,
        html: need(files[file], `HTML for ${file}`),
      },
    })),
  };
}
