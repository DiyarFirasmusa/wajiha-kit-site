// Reads the kit (kit-root.mjs: .kit/ or WAJIHA_KIT_DIR) and writes the facts the pages show into
// src/site/generated/kit.json. Run after scripts/fetch-kit.mjs, before dev, check and build.
import { mkdirSync, writeFileSync } from 'node:fs'
import { agentNames, facts, hookEvents, manualSkills, ruleGroups, skillNames, version } from '../src/site/lib/plugin.node.ts'

mkdirSync('src/site/generated', { recursive: true })
const data = { version, facts, skillNames, agentNames, hookEvents, ruleGroups, manualSkills: [...manualSkills] }
writeFileSync('src/site/generated/kit.json', `${JSON.stringify(data, null, 2)}\n`)
console.log(`kit-data: v${version}, ${skillNames.length} skills, ${agentNames.length} agents`)
