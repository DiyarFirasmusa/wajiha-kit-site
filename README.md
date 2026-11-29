# Wajiha Kit website

The public site of the plugin, English at `/` and Arabic at `/ar/`. Live at https://www.wajihakit.com. It is not part
of the plugin and is not installed into projects. The plugin lives in
[DiyarFirasmusa/wajiha-kit](https://github.com/DiyarFirasmusa/wajiha-kit).

It runs on TanStack Start (React 19, server-rendered), built from the kit's own website foundation
(`plugins/wajiha-kit/starters/website`): its server, security headers, checks and tests, with the site's own pages in
`src/site/`. The addresses, words, look and scripts are the ones the Astro version had.

```bash
npm ci
npm run setup:env  # once: copies .env.example to .env.local
npm run dev        # http://localhost:5190/
npm run check      # types, lint, format, translations, env, CSS, tooling, unit tests
npm run build      # .output/ (VITE_SITE_URL is required for a production build)
npm run check:bundle  # after a build: page sizes within budget
npm run og         # share images, after a build (needs Chrome)
```

`dev` and `build` first run `npm run kit`: `scripts/fetch-kit.mjs` fetches one commit of the kit (`main`, or
`WAJIHA_KIT_REF`) into `.kit/`, then `scripts/kit-data.ts` reads it and writes `src/site/generated/` (the version, the
counts, the names, the references, the safety check's verdicts, and every kit Markdown file as HTML, one file each).
To preview a local checkout instead, set `WAJIHA_KIT_DIR`, for example `WAJIHA_KIT_DIR=../frontend-kit npm run dev`.
The pages never read the kit themselves.

Building needs `bash`, `git` and `jq`: the safety-check demo runs the plugin's real `guard-bash.sh` and keeps what it
answers.

## Deploy (Vercel)

Vercel project `wajiha-kit`, connected to `main`: a push publishes; a branch gets a preview. `wajihakit.com`
redirects to `www.wajihakit.com`. `vercel.json` holds the install and build commands; the build output is Vercel's own
format (Nitro's Vercel preset, server functions on Node 24). On Vercel the build uses `https://www.wajihakit.com` and
turns on search engines only for the production deployment (`vite.config.ts`); values set in the Vercel project win.
The server sets the security headers itself (`src/shared/server/security-headers.ts`), so `vercel.json` has none.

## How it stays true to the plugin

- Counts, version, rule files and hook events are read from the kit at build time. A new kit release shows on the site
  at the next deploy: redeploy after a release.
- The build fails when the plugin has a skill, agent, rule file, hook event or example project with no copy here (or the
  reverse). What to add, in both languages:

  | Added to the plugin | Add here                                                                                                                          |
  | ------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
  | a skill             | one line in `src/site/content/catalogue.ts`, its page in `src/site/content/guide/skills/<group>.ts`, why and when in `purpose.ts` |
  | an agent            | one line in `src/site/content/catalogue.ts`, its page in `src/site/content/guide/agents.ts`, why and when in `purpose.ts`         |
  | a rule file         | `src/site/content/guide/rules.ts` and `purpose.ts` (a new folder also needs a name in `src/site/content/*-details.ts`)            |
  | a hook event        | `src/site/content/*-details.ts`, `src/site/content/guide/checks.ts` and `purpose.ts`                                              |
  | an example project  | `src/site/content/guide/examples.ts`                                                                                              |

- Prose claims are written by hand. Review them when the plugin's behaviour changes.

## Words

Every sentence is a pair: `t('English', 'العربية')` in `src/site/content/**`. Rules for the words: plain language for
people who build with AI and for backend developers, one name per thing (kit, specialist, safety check, reviewer,
backend), no prices, and the only person named is Diyar Firas with his GitHub link. A Latin word inside Arabic text is
wrapped in the isolate marks `⁦ … ⁩`. Arabic is Modern Standard Arabic. (The foundation's i18next and
`src/shared/locales/` only carry the 404 and error titles.)

## Pages and routes

| Route file                                       | Pages                                                                |
| ------------------------------------------------ | -------------------------------------------------------------------- |
| `src/routes/index.tsx`                           | the English home page, `/`                                           |
| `src/routes/$locale/index.tsx`                   | the Arabic home page, `/ar/` (`/en/` goes to `/`)                    |
| `src/routes/$.tsx`                               | every English guide page (`/docs/`, `/skills/review/`, …) or the 404 |
| `src/routes/$locale/$.tsx`                       | every Arabic guide page (`/ar/docs/`, …) or the 404                  |
| `src/routes/sitemap[.]xml.ts`, `robots[.]txt.ts` | the sitemap of every page in both languages, and robots              |

Every page ends with a slash; the server sends any other spelling of a page that exists there in one 301
(`src/shared/server/canonical-redirect.ts`, with the site's pages from `src/config/canonical-site.ts`).

`src/site/guide.ts` knows every guide page (`allRoutes()` in `src/site/lib/routes.ts`) and what each needs; the route
loads its data on demand (`src/site/guide-load.ts` → `guide-data.ts`), so the bundle every page loads stays small. The
frame is `src/site/components/DocPage.tsx` with the tree (`DocsTree.tsx`); the body is picked in `GuideBody.tsx` from
`src/site/components/pages/`. A new topic page is an entry in `PAGES`, a place in `SECTIONS` and a component in
`BODIES`. A skill, agent, rule or check shows the plugin's own file in folds (`Source` in
`src/site/components/guide/blocks.tsx`), from the HTML the kit step made.

## The home page

`src/site/components/HomePage.tsx` puts the parts in order. Each part carries its mark `n/of` (`SectionMark.tsx`), and
the header names the same parts with the same numbers (`places` in `Header.tsx`): when a part is added, moved or
removed, change the three together.

| n   | Part          | Component        | What it shows                                                                                                        |
| --- | ------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------- |
| –   | `#intro`      | `Hero.tsx`       | the title, and the opening console playing a first run (`client/life.ts`)                                            |
| 1   | `#builds`     | `Builds.tsx`     | three tabs (site, dashboard, both); the words and four cards with small pictures beside a console, both ending level |
| 2   | `#why`        | `Compare.tsx`    | the same request twice: Claude alone (its console says Claude) and with the kit, marked from a lane between them     |
| 3   | `#foundation` | `Foundation.tsx` | four developer panes (package.json, `src`, the terminal, the headers) that keep working while on screen              |
| 4   | `#example`    | `Example.tsx`    | six steps in two rows of Wajiha consoles, joined by one line that draws with the scroll (`client/road.ts`)           |
| 5   | `#install`    | `GetIt.tsx`      | the two steps to start, the message to copy                                                                          |

The house look, kept the same in every part:

- **One window.** Every picture is a Wajiha console (`Console.tsx`: the `WjHead` strip with the kit's mark,
  `my-shop / main` and its state, your message, the changes strip, the reply box `WjBox`). The broken side of the
  comparison is the only console that is Claude's alone.
- **Two sides.** Words on the reading side, the console on the other, and the two end at the same height.
- **Orange only on buttons.** Turquoise marks what is done or lit; red only marks what is broken.
- **No empty room in a box.** A pane fills its card; a card stretches to its row.
- **Alive only when looked at.** Loops start when their part is seen (`data-alive`); a part off screen, a part left
  alone for 9 seconds, and a background tab pause every animation (`client/calm.ts`, `styles/calm.css`); nothing moves
  for a visitor who asked for less motion.
- **Floating cards only on a console's edge**, never over the conversation or the words.
- The ground is a plain grid of lines; the pointer lights the grid around it (`body::before`, `client/pointer.ts`).
- The header lifts into a floating bar once the page moves, and the footer is a console window
  (`styles/chrome-console.css`).

## Scripts and styles

The page's scripts are plain DOM scripts in `src/site/client/`, started once React has put the page in the document
(`startSiteScripts` in `client/app.ts`, called from `HomePage.tsx` and `DocPage.tsx`, each with an `AbortSignal` that
ends them when the page goes away). The ones the home page leans on:

| Script           | Does                                                                                            |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| `alive.ts`       | marks a part `.is-alive` while on screen and `.has-started` once seen                           |
| `calm.ts`        | pauses the animations of parts off screen or left alone, and of a background tab                |
| `reveal.ts`      | motion tied to the scroll (parts rise, windows turn in)                                         |
| `hub.ts`         | walks the cards of a `[data-hub]` one by one (`data-on`); pointing at one holds it              |
| `vs.ts`          | lights the comparison's numbered marks with the parts they point at                             |
| `road.ts`        | draws the "how it works" line from where the steps really are, and draws it as the page scrolls |
| `aim.ts`         | the demo pointer in a `[data-aim]` part: it moves to what is lit and presses it                 |
| `tilt.ts`        | a card leans to the mouse (`--rx`, `--ry`) and knows where the mouse is on it (`--mx`, `--my`)  |
| `select.ts`      | selected words get a small "Copy" pill                                                          |
| `page-chrome.ts` | the header: its ground, the part being read, the reading line, the menu                         |

Styles, as the Astro site loaded them:

- **Every page.** `src/site/styles/entry-site.css` (linked by `src/routes/__root.tsx`): the fonts, `site.css` (the
  shared files in cascade layers), `selection.css`, `chrome-console.css` and `calm.css`.
- **The home page.** `entry-home.css` (linked by the home routes): `home9/index.css` (unlayered, so it wins over the
  shared layers), each part's own file, and `home9/center.css` last.
- **The guide.** `entry-docs.css` (linked by the guide routes): `docs/index.css` and `docs/live.css`.

When you change a rule, search the later files for the same selector first: a later file or an unlayered one wins.
The template's CSS check (logical properties only) skips `src/site/styles/`, whose left/right are deliberate.

## Checks

`npm run check` is the foundation's suite. Its lint config relaxes a few rules for `src/site/**` only (the ported code
keeps the live site's HTML: cards that take focus, `role="status"` announcers, fixed lists keyed by place); tighten them
one at a time, checking each page against the live one. `npm run test:e2e` builds the site and runs the browser tests
(`e2e/`) on a sample of every kind of page in both languages.

The Content-Security-Policy allows inline styles (the pages pass values to their CSS through style attributes) and
`data:` images, as the live site did; scripts are nonce-only.

## Share images

`npm run og` (after `npm run build`) starts the built server for a moment, runs Chrome on `design/og/og.html` and
writes the share images: `public/og.jpg`, `public/og-ar.jpg` and one `public/og/<page>[-ar].jpg` per guide page (title,
words and section colour read from the page), plus copies in `brand/cover/`. Set `CHROME` to the browser's path if it
is not found.
