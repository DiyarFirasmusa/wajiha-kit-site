// Fetches the kit (DiyarFirasmusa/wajiha-kit) into .kit/ before dev, check and build: one commit, no history.
//   WAJIHA_KIT_REF=<branch or tag>   which version the site describes (default: main)
//   WAJIHA_KIT_DIR=<folder>          use that checkout instead and fetch nothing
// Needs git. A failure stops the build: a site built without the kit would describe nothing.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { KIT_CLONE, KIT_ROOT } from '../kit-root.mjs';

const REPO = 'https://github.com/DiyarFirasmusa/wajiha-kit.git';
const REF = process.env.WAJIHA_KIT_REF || 'main';
const git = (...args) => execFileSync('git', args, { stdio: ['ignore', 'ignore', 'inherit'] });

if (KIT_ROOT !== KIT_CLONE) {
  if (!existsSync(join(KIT_ROOT, 'plugins', 'wajiha-kit'))) {
    console.error(`fetch-kit: WAJIHA_KIT_DIR=${KIT_ROOT} has no plugins/wajiha-kit.`);
    process.exit(1);
  }
  console.log(`fetch-kit: using ${KIT_ROOT}`);
  process.exit(0);
}

try {
  if (!existsSync(join(KIT_CLONE, '.git'))) {
    git('init', '-q', KIT_CLONE);
  }
  git('-C', KIT_CLONE, 'fetch', '-q', '--depth', '1', REPO, REF);
  git('-C', KIT_CLONE, 'checkout', '-q', '--force', 'FETCH_HEAD');
} catch {
  console.error(`fetch-kit: could not fetch ${REF} of ${REPO} into .kit/.`);
  process.exit(1);
}
const head = execFileSync('git', ['-C', KIT_CLONE, 'rev-parse', '--short', 'HEAD'], {
  encoding: 'utf8',
}).trim();
console.log(`fetch-kit: ${REF} (${head}) in .kit/`);
