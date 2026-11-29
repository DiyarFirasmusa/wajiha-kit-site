import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { resolveRuleSlug } from '../guide';
import { paragraphs, point, rich } from '../guide-data/topics/developers';
import { getDevelopers } from './developers';

describe('the developers page text', () => {
  it('turns code in backticks into code runs', () => {
    expect(rich('Run `npm run check` now.')).toEqual([
      { text: 'Run ', code: false },
      { text: 'npm run check', code: true },
      { text: ' now.', code: false },
    ]);
    expect(rich('`a` b')).toEqual([
      { text: 'a', code: true },
      { text: ' b', code: false },
    ]);
  });

  it('reads a long paragraph as short ones, two sentences each', () => {
    expect(paragraphs('One. Two. Three.')).toEqual([
      [{ text: 'One. Two.', code: false }],
      [{ text: 'Three.', code: false }],
    ]);
    expect(paragraphs('واحد. اثنان؟ ثلاثة.')).toHaveLength(2);
  });

  it('makes the first sentence the point', () => {
    expect(point('Lead. The rest. More.')).toEqual({
      lead: [{ text: 'Lead.', code: false }],
      rest: [{ text: 'The rest. More.', code: false }],
    });
    expect(point('Only one')).toEqual({ lead: [{ text: 'Only one', code: false }], rest: [] });
  });

  it.each(LOCALES)('gives every section its words in %s', async (locale) => {
    const topic = await getDevelopers(locale);
    expect(topic.quick).toBe(topic.terminal.commands[0]);
    expect(topic.who.items).toHaveLength(2);
    expect(topic.setup.writes.map(({ path }) => path)).toContain('CLAUDE.md');
    expect(topic.checks.items.every(({ lead }) => lead.length > 0)).toBe(true);
    expect(topic.more.paragraphs.length).toBeGreaterThan(1);
  });

  it('links to rule files that exist', async () => {
    const { tidy } = await getDevelopers(LOCALES[0]);
    for (const { target } of tidy.rules) {
      expect(target.kind === 'rules' && (await resolveRuleSlug(target.slug))).toBeTruthy();
    }
  });
});
