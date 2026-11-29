import { describe, expect, it } from 'vitest';
import { LOCALES } from '@/shared/lib/i18n/languages';
import { getLicence, type LegalTopic } from './licence';
import { getPrivacy } from './privacy';
import { getTerms } from './terms';

const PAGES = { licence: getLicence, privacy: getPrivacy, terms: getTerms };

function expectWhole(topic: LegalTopic) {
  expect(topic.updated).not.toBe('');
  expect(topic.sections.length).toBeGreaterThan(0);
  expect(new Set(topic.sections.map(({ id }) => id)).size).toBe(topic.sections.length);
  for (const section of topic.sections) {
    expect(section.title).not.toBe('');
    expect(section.paragraphs.length).toBeGreaterThan(0);
    expect(new Set(section.paragraphs).size).toBe(section.paragraphs.length);
    for (const link of section.links) {
      expect('href' in link ? link.href : link.target.kind).toMatch(/^(https:\/\/|page$)/);
    }
  }
}

describe('the legal pages', () => {
  for (const [page, get] of Object.entries(PAGES)) {
    it.each(LOCALES)(`gives every section of ${page} its words in %s`, async (locale) => {
      expectWhole(await get(locale));
    });
  }

  it('links the terms to the licence page inside the guide, and the licence to its file', async () => {
    const terms = await getTerms(LOCALES[0]);
    expect(terms.sections.flatMap(({ links }) => links)).toContainEqual(
      expect.objectContaining({ target: { kind: 'page', id: 'licence' } }),
    );
    const licence = await getLicence(LOCALES[0]);
    expect(licence.sections.flatMap(({ links }) => links)).toContainEqual(
      expect.objectContaining({ href: expect.stringMatching(/\/blob\/main\/LICENSE$/) }),
    );
  });
});
