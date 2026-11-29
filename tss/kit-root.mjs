// Where the kit's own files are (plugins/wajiha-kit, examples/, CHANGELOG.md, brand/): the site reads its numbers,
// the skill and agent pages and the changelog from them, so it never says something the plugin doesn't do.
//
//   WAJIHA_KIT_DIR=<folder>   a checkout of DiyarFirasmusa/wajiha-kit (for example ../frontend-kit, to preview
//                             unreleased changes)
//   otherwise                 .kit/, the shallow clone scripts/fetch-kit.mjs makes before dev, check and build
import { resolve } from 'node:path';

export const KIT_CLONE = resolve(process.cwd(), '.kit');
export const KIT_ROOT = process.env.WAJIHA_KIT_DIR
  ? resolve(process.env.WAJIHA_KIT_DIR)
  : KIT_CLONE;
