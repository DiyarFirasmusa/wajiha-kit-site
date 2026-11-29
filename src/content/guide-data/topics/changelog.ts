// Cuts the kit's CHANGELOG.md (as HTML) into versions: the file's own "1.16.0" headings cut it, and the text
// before the first one is its preface, which the page leaves out.
import { CHANGELOG_FILE, type ChangelogTopic, type ChangelogVersion } from '../../topics/changelog';
import { githubBlob, need } from '../lookups';

const VERSION_HEADING = /<h([2-4])[^>]*>\s*\d+\.\d+/;
const TAG = /<[^>]+>/g;

export function splitVersions(html: string): ChangelogVersion[] {
  const level = VERSION_HEADING.exec(html)?.[1];
  if (level === undefined) {
    return [];
  }
  const heading = new RegExp(String.raw`^<h${level}[^>]*>([\s\S]*?)</h${level}>`);
  return html
    .split(new RegExp(String.raw`(?=<h${level}[\s>])`))
    .slice(1)
    .map((part) => {
      const match = heading.exec(part);
      return {
        version: (match?.[1] ?? '').replace(TAG, '').trim(),
        html: part.slice(match?.[0].length ?? 0).trim(),
      };
    })
    .filter(({ version }) => /^\d+\.\d+/.test(version));
}

export function buildChangelog(files: Record<string, string>): ChangelogTopic {
  const [latest, ...earlier] = splitVersions(need(files[CHANGELOG_FILE], 'HTML for CHANGELOG.md'));
  return { latest, earlier, githubUrl: githubBlob(CHANGELOG_FILE) };
}
