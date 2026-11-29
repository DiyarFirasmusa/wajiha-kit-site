// The kit's own CHANGELOG.md for /changelog, cut into one part per version. The text is the kit's, in English, in
// every page language: only the page's own words around it are translated.
import { getKitFiles } from '../guide';

export interface ChangelogVersion {
  version: string;
  /** The version's notes, rendered from the kit's Markdown at build time. */
  html: string;
}

export interface ChangelogTopic {
  latest: ChangelogVersion | undefined;
  earlier: ChangelogVersion[];
  githubUrl: string;
}

export const CHANGELOG_FILE = 'CHANGELOG.md';

/** Takes no language: the changelog is written once, in English. */
export async function getChangelog(): Promise<ChangelogTopic> {
  const [{ buildChangelog }, files] = await Promise.all([
    import('../guide-data/topics/changelog'),
    getKitFiles([CHANGELOG_FILE]),
  ]);
  return buildChangelog(files);
}
