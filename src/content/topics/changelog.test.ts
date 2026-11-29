import { describe, expect, it } from 'vitest';
import { splitVersions } from '../guide-data/topics/changelog';
import { getChangelog } from './changelog';

describe('the changelog', () => {
  it('cuts the file at its version headings and leaves the preface out', () => {
    const html =
      '<h3>Changelog</h3><p>Preface.</p><h3>1.2.0</h3><p>New.</p><h3>1.1.0</h3><ul><li>Old.</li></ul>';
    expect(splitVersions(html)).toEqual([
      { version: '1.2.0', html: '<p>New.</p>' },
      { version: '1.1.0', html: '<ul><li>Old.</li></ul>' },
    ]);
    expect(splitVersions('<p>No versions.</p>')).toEqual([]);
  });

  it('reads the kit’s own changelog, newest version first', async () => {
    const { latest, earlier, githubUrl } = await getChangelog();
    expect(latest?.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(latest?.html).not.toBe('');
    expect(earlier.length).toBeGreaterThan(0);
    expect(earlier.map(({ version }) => version)).not.toContain(latest?.version);
    expect(githubUrl).toMatch(/\/blob\/main\/CHANGELOG\.md$/);
  });
});
