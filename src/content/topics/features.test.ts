import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { anchorOf } from '../guide-data/topics/features';
import { facts } from '../kit/plugin';
import { getFeatures } from './features';

describe('anchorOf', () => {
  it('makes the live site anchor from a title, in any script', () => {
    expect(anchorOf('It learns your project')).toBe('it-learns-your-project');
    expect(anchorOf('أضف شيئا جديدا')).toBe('أضف-شيئا-جديدا');
    const isolated = `${String.fromCharCode(0x2066)}MCP${String.fromCharCode(0x2069)} servers!`;
    expect(anchorOf(isolated)).toBe('mcp-servers');
  });
});

describe('getFeatures', () => {
  it.each(LOCALES)('counts the kit and gives each group a unique anchor in %s', async (locale) => {
    const topic = await getFeatures(locale);
    expect(topic.inventory.items[0]?.amount).toBe(facts.skills);
    const ids = topic.groups.map(({ id }) => id);
    expect(new Set([...ids, 'inventory', 'tools']).size).toBe(ids.length + 2);
    for (const { id, items } of topic.groups) {
      expect(id).not.toBe('');
      expect(items.length).toBeGreaterThan(0);
    }
  });
});
