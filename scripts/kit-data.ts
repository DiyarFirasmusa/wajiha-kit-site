// Reads the kit (kit-root.mjs: .kit/ or WAJIHA_KIT_DIR) at build time and writes what the pages show:
//   src/site/generated/kit.json          the version, the counts and the names (every page)
//   src/site/generated/kit-details.json  the references, rule files and the safety check's verdicts (the guide)
//   src/site/generated/ref/<id>.json   each of the kit's Markdown files as HTML, one file each, so a page loads only its own
// Run after scripts/fetch-kit.mjs, before dev, check and build (npm run kit). The pages never read the kit themselves.
import { globSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, posix, resolve } from 'node:path';
import { marked } from 'marked';
import { KIT_ROOT } from '../kit-root.mjs';
import { projects } from '../src/site/content/guide/projects.ts';
import {
  agentFacts,
  hookScripts,
  profilesOf,
  ruleFiles,
} from '../src/site/lib/plugin-details.node.ts';
import {
  agentNames,
  facts,
  hookEvents,
  manualSkills,
  ruleGroups,
  skillNames,
  version,
} from '../src/site/lib/plugin.node.ts';
import { refId } from '../src/site/lib/ref-id.ts';
import {
  agentReference,
  hookRuns,
  skillReference,
  templateJson,
} from '../src/site/lib/reference.node.ts';
import { verdicts } from '../src/site/lib/verdicts.node.ts';

const PLUGIN = 'plugins/wajiha-kit';
const BLOB = 'https://github.com/DiyarFirasmusa/wajiha-kit/blob/main/';
const OUT = 'src/site/generated';

/** Placeholders such as <name> are words, not tags. Code keeps its own, also when a span of it wraps a line. */
function tagsAsWords(markdown: string): string {
  const out: string[] = [];
  let words: string[] = [];
  let fence: string | undefined;
  const flush = (): void => {
    if (words.length === 0) {
      return;
    }
    out.push(
      words
        .join('\n')
        .replace(/(`+)(?:(?!\n[ \t]*\n)[\s\S])*?\1|</g, (part) => (part === '<' ? '&lt;' : part)),
    );
    words = [];
  };
  for (const line of markdown.split('\n')) {
    const mark = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (mark && (!fence || line.trim().startsWith(fence))) {
      flush();
      fence = fence ? undefined : mark;
      out.push(line);
    } else if (fence) {
      out.push(line);
    } else {
      words.push(line);
    }
  }
  flush();
  return out.join('\n');
}

/** Fits a file into a page of the site: lower headings, its links on GitHub, wide things scroll on their own. */
function asSection(html: string, file: string): string {
  return html
    .replace(
      /<(\/?)h([1-6])\b[^>]*>/g,
      (_, close: string, level: string) =>
        `<${close}h${Math.max(3, Math.min(5, Number(level) + 1))}>`,
    )
    .replace(/href="([^"]+)"/g, (all, href: string) =>
      /^[a-z]+:/i.test(href)
        ? all
        : `href="${BLOB}${href.startsWith('#') ? file + href : posix.normalize(posix.join(dirname(file), href))}"`,
    )
    .replace(/<input[^>]*>\s*/g, '')
    .replace(/<pre[^>]*>/g, '<pre tabindex="0">')
    .replaceAll('<table>', '<div class="wide" tabindex="0" role="group" aria-label="Table"><table>')
    .replaceAll('</table>', '</table></div>');
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/ref`, { recursive: true });

const files = [
  'CHANGELOG.md',
  ...['skills/**/*.md', 'agents/*.md', 'templates/**/rules/*.md', 'output-styles/*.md'].flatMap(
    (pattern) =>
      globSync(`${PLUGIN}/${pattern}`, { cwd: KIT_ROOT }).map((file) => file.replaceAll('\\', '/')),
  ),
];
for (const file of files) {
  const body = readFileSync(resolve(KIT_ROOT, file), 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '');
  const html = asSection(
    marked.parse(tagsAsWords(body), { gfm: true, async: false }) as string,
    file,
  );
  writeFileSync(`${OUT}/ref/${refId(file)}.json`, JSON.stringify({ html }));
}

// Two files: the small one every page needs (the header shows the version), and the guide's details.
const data = {
  version,
  facts,
  skillNames,
  agentNames,
  hookEvents,
  ruleGroups,
  manualSkills: [...manualSkills],
};
writeFileSync(`${OUT}/kit.json`, `${JSON.stringify(data, null, 2)}\n`);
const details = {
  skillReference,
  agentReference,
  hookRuns: Object.fromEntries(hookEvents.map((event) => [event, hookRuns(event)])),
  templateJson: Object.fromEntries(
    projects.map(({ id }) => [
      id,
      {
        'wajiha-kit.json': templateJson(id, 'wajiha-kit.json'),
        'settings.json': templateJson(id, 'settings.json'),
      },
    ]),
  ),
  ruleFiles,
  profiles: Object.fromEntries(skillNames.map((name) => [name, profilesOf(name)])),
  agentFacts,
  hookScripts,
  verdicts,
  references: files,
};
writeFileSync(`${OUT}/kit-details.json`, `${JSON.stringify(details, null, 2)}\n`);
console.log(
  `kit-data: v${version}, ${skillNames.length} skills, ${agentNames.length} agents, ${files.length} files as HTML`,
);
