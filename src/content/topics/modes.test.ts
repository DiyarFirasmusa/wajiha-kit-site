import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { resolveSkillSlug } from '../guide';
import { sectionId } from '../guide-data/topics/modes';
import { getModes } from './modes';

describe('getModes', () => {
  it.each(LOCALES)('gives every mode its text, reason and limits in %s', async (locale) => {
    const topic = await getModes(locale);
    const modes = topic.groups.flatMap((group) => group.modes);
    expect(modes.map(({ name }) => name)).toContain('read-only');
    for (const mode of modes) {
      expect(mode.text).not.toBe('');
      expect(mode.why).not.toBe('');
      expect(mode.held).not.toBe('');
    }
    expect(new Set(topic.groups.map(({ id }) => id)).size).toBe(topic.groups.length);
  });

  it('shows both report styles from the kit, and links to a skill that exists', async () => {
    const topic = await getModes(LOCALES[0]);
    expect(topic.reports.map(({ source }) => source.name)).toEqual([
      'frontend-report.md',
      'audit-report.md',
    ]);
    for (const { source } of topic.reports) {
      expect(source.html).toContain('<');
    }
    expect(topic.skill.kind === 'skills' && (await resolveSkillSlug(topic.skill.slug))).toBe(
      'mode',
    );
  });

  it('makes a section anchor from a title', () => {
    expect(sectionId('Modes for the whole project')).toBe('modes-for-the-whole-project');
    expect(sectionId('أنماط للمشروع كله')).toBe('أنماط-للمشروع-كله');
  });
});
