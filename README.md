# Wajiha Kit website

The public site of the plugin, in English (`/en`) and Arabic (`/ar`). Live at https://www.wajihakit.com. The plugin
lives in [DiyarFirasmusa/wajiha-kit](https://github.com/DiyarFirasmusa/wajiha-kit).

This branch is the site rebuilt on the kit's own website foundation (`plugins/wajiha-kit/starters/website`), copied
the way the setup skill copies it, with every page added by the foundation's recipes and no rule relaxed. It is a
test of the plugin: what the foundation made hard or missed is in [FINDINGS.md](FINDINGS.md). How the project is built
is in `CLAUDE.md`, `.claude/rules/` and `STRUCTURE.md`.

```bash
npm ci
npm run setup:env     # once: copies .env.example to .env.local
npm run dev           # http://localhost:5190/en
npm run check         # types, lint, format, translations, env, CSS, tooling, unit tests
npm run build         # .output/ (VITE_SITE_URL is required for a production build)
npm run check:bundle  # after a build: page sizes within budget
npm run test:e2e      # builds and runs the browser tests
```

## Where things are

| Path                                         | What                                                                  |
| -------------------------------------------- | --------------------------------------------------------------------- |
| `src/features/website/home/`                 | the home page: its parts, hooks and words                             |
| `src/features/website/<page>/`               | each guide page (docs, get-started, skills, modes, ...) and its words |
| `src/shared/components/guide/`               | the guide frame, the docs tree and the content blocks                 |
| `src/shared/components/console/`             | the Wajiha console window the pictures are drawn with                 |
| `src/shared/components/site-header.tsx`, ... | the header, footer, search, page ground                               |
| `src/content/guide.ts`, `src/content/topics` | the only way pages read the guide's content                           |
| `src/content/text/`                          | the guide's words, English and Arabic side by side                    |
| `src/content/kit/`                           | readers of the kit's data                                             |
| `src/shared/style/tokens.css`                | the identity's colours, fonts and sizes                               |

## The kit as content

`npm run kit` (run before `dev` and `build`) fetches one commit of the kit (`main`, or `WAJIHA_KIT_REF`) into `.kit/`
with `scripts/fetch-kit.mjs`, then `scripts/kit-data.ts` writes `.kit-data/`: the version, the counts, the names, the
references, the safety check's verdicts, and every kit Markdown file as HTML (one file each, loaded only by the page
that shows it). To preview a local checkout instead, set `WAJIHA_KIT_DIR` (for example `WAJIHA_KIT_DIR=../frontend-kit`).
The build fails when the plugin has a skill, agent, rule file or hook event with no words here, or the reverse.

Building needs `bash`, `git` and `jq`: the safety-check demo runs the plugin's real `guard-bash.sh`.

## Deploy (Vercel)

Vercel project `wajiha-kit`, connected to `main`; a branch gets a preview. `vercel.json` holds the install and build
commands; the build is Nitro's Vercel preset on Node 24. On Vercel the build uses `https://www.wajihakit.com` and turns
on search engines only for the production deployment (`vite.config.ts`). The server sets the security headers itself.
