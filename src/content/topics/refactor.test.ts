import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { resolveSkillSlug } from '../guide';
import { getRefactor } from './refactor';

describe('getRefactor', () => {
  it.each(LOCALES)('gives the commands, the measures and seven phases in %s', async (locale) => {
    const topic = await getRefactor(locale);
    expect(topic.steps.map(({ command }) => command)).toContain('/wajiha-kit:refactor-mode audit');
    expect(topic.measures.length).toBeGreaterThan(0);
    expect(topic.phases).toHaveLength(7);
    expect(new Set([...topic.measures, ...topic.phases]).size).toBe(
      topic.measures.length + topic.phases.length,
    );
  });

  it('links to a skill that exists', async () => {
    const { skill } = await getRefactor(LOCALES[0]);
    expect(skill.kind === 'skills' && (await resolveSkillSlug(skill.slug))).toBe('refactor-mode');
  });
});
