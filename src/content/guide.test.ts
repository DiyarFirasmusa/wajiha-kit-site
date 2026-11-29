import { describe, expect, it } from 'vitest';
import { siteName } from '@/config/site.config';
import { LOCALES } from '@/shared/lib/i18n/languages';
import {
  getAgent,
  getCheck,
  getDocsHub,
  getGuideFrame,
  getJourney,
  getKitFiles,
  getPageIndex,
  getRule,
  getSkill,
  getTopic,
  listAgents,
  listChecks,
  listGuideEntries,
  listRules,
  listSkills,
  resolveRuleSlug,
  resolveSkillSlug,
} from './guide';
import { unwrapAbout } from './guide-data/checks';
import { describe as describePage } from './guide-data/frame';
import { pathKinds } from './guide-data/rules';
import { RULE_SEGMENTS, SLUGS } from './guide-slugs';
import { facts } from './kit/plugin';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe('the guide slugs', () => {
  it('lists every skill, specialist, rule file and check of the kit once, as lowercase kebab-case', async () => {
    const entries = await listGuideEntries();
    const count = (kind: string) => entries.filter((entry) => entry.kind === kind).length;
    expect(count('skills')).toBe(facts.skills);
    expect(count('agents')).toBe(facts.agents);
    expect(count('rules')).toBe(facts.rules);
    expect(count('checks')).toBe(facts.events);
    for (const { kind, slug } of entries) {
      // A rule's slug is its path (the live address): one or two group segments, then its name.
      const segments = kind === 'rules' ? slug.split('/') : [slug];
      expect(kind === 'rules' ? RULE_SEGMENTS : [1], slug).toContain(segments.length);
      for (const segment of segments) {
        expect(segment).toMatch(SLUG);
      }
    }
    expect(SLUGS.rules).toEqual(
      expect.arrayContaining([
        'shared/accessibility',
        'website/performance',
        'dashboard/next/routing',
      ]),
    );
    expect(new Set(entries.map(({ kind, slug }) => `${kind}/${slug}`)).size).toBe(entries.length);
  });

  it('resolves another case to the stored spelling, and nothing for an unknown slug', async () => {
    expect(await resolveSkillSlug('REVIEW')).toBe('review');
    expect(await resolveRuleSlug('Website/Performance')).toBe('website/performance');
    expect(await resolveRuleSlug('DASHBOARD/Next/Routing')).toBe('dashboard/next/routing');
    expect(await resolveRuleSlug('website-performance')).toBeUndefined();
    expect(await resolveSkillSlug('no-such-skill')).toBeUndefined();
  });
});

describe('getGuideFrame', () => {
  it('gives an entry the live site title, a padded description and the Guide > Skills > review trail', async () => {
    const frame = await getGuideFrame({ kind: 'skills', slug: 'review' }, 'en');
    expect(frame.meta.title).toBe('review: Skills');
    expect(frame.meta.description).toBe(
      `Reviews your work against the standards and against what you asked. Part of the ${siteName('en')} guide: Skills.`,
    );
    expect(frame.title).toBe('review');
    expect(frame.titleIsName).toBe(true);
    expect(frame.section).toBe('skills');
    expect(frame.trail.map(({ name }) => name)).toEqual(['Guide', 'Skills', 'review']);
    expect(frame.previous?.name).toBe('verify');
    expect(frame.next?.name).toBe('live-check');
  });

  it('writes the Arabic frame in Arabic, with the brand in Arabic', async () => {
    const frame = await getGuideFrame({ kind: 'checks', slug: 'pre-tool-use' }, 'ar');
    expect(frame.meta.title).toBe('PreToolUse: فحوص الأمان');
    expect(frame.meta.description).toBe(
      `المساعد يوشك على استخدام أداة. من دليل ${siteName('ar')}، قسم فحوص الأمان.`,
    );
  });

  it('names a rule file with its group, which tells two files of the same name apart', async () => {
    const frame = await getGuideFrame({ kind: 'rules', slug: 'website/performance' }, 'en');
    expect(frame.meta.title).toBe('performance.md: Rules (Website)');
    expect(frame.meta.description).toBe(
      'The speed budget for real phones: the first byte from the server, images, fonts and JavaScript.',
    );
  });

  it('gives a topic page its title and lead, and a first page no previous one', async () => {
    const frame = await getGuideFrame({ kind: 'page', id: 'docs' }, 'en');
    expect(frame.title).toBe('The guide: from your first idea to a working project.');
    expect(frame.titleIsName).toBe(false);
    expect(frame.meta.title).toBe('Guide');
    expect(frame.trail).toHaveLength(1);
    expect(frame.previous).toBeUndefined();
    expect(frame.next?.target).toEqual({ kind: 'page', id: 'guide' });
  });

  it('opens the tree group of the page being read, and keeps the others folded', async () => {
    const frame = await getGuideFrame({ kind: 'agents', slug: 'planner' }, 'en');
    const open = frame.tree.filter((group) => group.open).map(({ id }) => id);
    expect(open).toEqual(['agents']);
    const leaves = frame.tree.flatMap(({ leaves: all }) => all);
    expect(leaves.some(({ key }) => key === frame.here)).toBe(true);
    expect(new Set(leaves.map(({ key }) => key)).size).toBe(leaves.length);
  });

  it('refuses a page the guide does not list', async () => {
    await expect(getGuideFrame({ kind: 'skills', slug: 'no-such-skill' }, 'en')).rejects.toThrow();
  });
});

describe('the entries, in every language', () => {
  for (const locale of LOCALES) {
    it(`${locale}: every skill, specialist, rule file and check has its words and its files`, async () => {
      for (const slug of SLUGS.skills) {
        const skill = await getSkill(slug, locale);
        expect(skill?.plain, slug).toBeTruthy();
        expect(skill?.ask.length, slug).toBeGreaterThan(0);
        for (const source of skill?.sources ?? []) {
          expect(source.html, source.file).not.toBe('');
        }
      }
      for (const slug of SLUGS.agents) {
        const agent = await getAgent(slug, locale);
        expect(agent?.why, slug).toBeTruthy();
        expect(agent?.source.html, slug).toBeTruthy();
      }
      for (const slug of SLUGS.rules) {
        const rule = await getRule(slug, locale);
        expect(rule?.why, slug).toBeTruthy();
        expect(rule?.source.html, slug).toBeTruthy();
      }
      for (const slug of SLUGS.checks) {
        const check = await getCheck(slug, locale);
        expect(check?.runs.length, slug).toBeGreaterThan(0);
      }
    });
  }

  it('answers undefined for a slug that names nothing', async () => {
    expect(await getSkill('nope', 'en')).toBeUndefined();
    expect(await getAgent('nope', 'en')).toBeUndefined();
    expect(await getRule('nope', 'en')).toBeUndefined();
    expect(await getCheck('nope', 'en')).toBeUndefined();
  });

  it('shows the PreToolUse guards and the Stop steps only on their own pages', async () => {
    expect((await getCheck('pre-tool-use', 'en'))?.guards.length).toBeGreaterThan(0);
    expect((await getCheck('pre-tool-use', 'en'))?.gateSteps).toEqual([]);
    expect((await getCheck('stop', 'en'))?.gateSteps.length).toBeGreaterThan(0);
  });
});

describe('the lists', () => {
  it('lists every skill once across its groups, and every specialist', async () => {
    const skills = await listSkills('en');
    expect(skills.groups.flatMap((group) => group.skills)).toHaveLength(facts.skills);
    expect(skills.sample.steps.length).toBeGreaterThan(0);
    expect((await listAgents('ar')).agents).toHaveLength(facts.agents);
  });

  it('lists every rule file under its group', async () => {
    const { groups } = await listRules('en');
    expect(groups.flatMap((group) => group.rules)).toHaveLength(facts.rules);
  });

  it('carries the guard real verdicts: everything is blocked except the typecheck', async () => {
    const { verdicts, moments } = await listChecks('en');
    expect(moments).toHaveLength(facts.events);
    for (const verdict of verdicts) {
      expect(verdict.denied, verdict.command).toBe(verdict.id !== 'typecheck');
      expect(verdict.reason, verdict.command).not.toBe('');
      expect(verdict.note, verdict.command).not.toBe('');
    }
  });

  it('builds the hub of /docs with the kit counts, and a topic head', async () => {
    const hub = await getDocsHub('en');
    expect(hub.kinds.map(({ kind, count }) => [kind, count])).toEqual([
      ['rules', facts.rules],
      ['skills', facts.skills],
      ['agents', facts.agents],
      ['checks', facts.events],
    ]);
    expect((await getTopic('modes', 'ar')).name).toBe('طرق العمل');
  });

  it('loads a kit file a topic page shows, and refuses one that was never made', async () => {
    const files = await getKitFiles(['CHANGELOG.md']);
    expect(files['CHANGELOG.md']).toContain('<');
    await expect(getKitFiles(['no/such/file.md'])).rejects.toThrow();
  });
});

describe('the blocks of the topic pages', () => {
  it('indexes every page of the guide once, by section, in every language', async () => {
    for (const locale of LOCALES) {
      const pages = (await getPageIndex(locale)).flatMap((section) => section.pages);
      expect(new Set(pages.map(({ target }) => JSON.stringify(target))).size).toBe(pages.length);
      expect(pages.every(({ name, about }) => name !== '' && about !== '')).toBe(true);
    }
  });

  it('walks one request from the sentence to the link', async () => {
    const steps = await getJourney('en');
    expect(steps.length).toBeGreaterThan(2);
    expect(steps[0]?.who).toBe('You');
  });
});

describe('the helpers', () => {
  it('pads a short description with its place in the guide and cuts a long one at a word', () => {
    expect(describePage('Reviews every change', 'Specialists', 'en')).toBe(
      `Reviews every change. Part of the ${siteName('en')} guide: Specialists.`,
    );
    const long = `${'word '.repeat(60)}end`;
    const cut = describePage(long, 'Rules', 'en');
    expect(cut.length).toBeLessThanOrEqual(160);
    expect(cut.endsWith('word…')).toBe(true);
  });

  it('says which kinds of file a rule reads, at most three', () => {
    expect(pathKinds(['src/**/*.tsx', '**/*.test.ts'])).toEqual(['source', 'screen', 'test']);
    expect(pathKinds(['*.unknown'])).toEqual([]);
  });

  it('joins the wrapped lines of a script description back into paragraphs', () => {
    expect(unwrapAbout('First line\n  goes on.\n\nSecond.\r\n')).toBe(
      'First line goes on.\n\nSecond.',
    );
  });
});
