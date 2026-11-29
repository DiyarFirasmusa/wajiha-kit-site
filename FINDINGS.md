# Findings for the plugin

This site was rebuilt on the kit's own website foundation (`plugins/wajiha-kit/starters/website`), copied the way the
setup skill copies it, and every page was added by the foundation's recipes, with no rule relaxed and no check
skipped. The rebuild is a test of the plugin. This file lists what the test found: places where the foundation or the
kit's rules got in the way of a faithful result, or missed something they should catch. Each one names what happened
and what the plugin could do.

## Setup and tooling

1. **The first commit of a copied foundation fails on Windows.** lint-staged passes every staged file on one command
   line; with the foundation's ~350 files `oxlint --fix` stops with "The command line is too long". The project had to
   be committed in parts of 35 files. _Plugin:_ lint-staged config with a function that chunks the file list, or the
   setup report should say how to make the first commit.
2. **`npm run fmt` formats folders that are not the app.** oxfmt formats `brand/` and `design/` (hand-made HTML and
   JSON of the identity) because the foundation's config ignores only build folders. _Plugin:_ a short "files that
   are not the app" ignore list in `oxfmt.config.ts`, documented.
3. **`check:tooling` reads generated files under `src/`.** It walks every file under `src`, ignored or not, so content
   generated at build time (the kit's Markdown as HTML) failed it with 14 "npm run X does not exist" errors that came
   from the kit's own docs. The generated data had to move out of `src/` (`.kit-data/`). _Plugin:_ walk `git ls-files`
   (plus untracked, not ignored) instead of the disk.

## Languages

4. **English first breaks the foundation's own tests.** The setup flow says to change only `languages.ts` when English
   is first, but `scripts/validate-i18n.test.ts`, `src/shared/server/root-redirect.test.ts` and
   `src/shared/lib/i18n/languages.test.ts` hard-code `ar` as the default, and `seo.test.ts`, `jsonld.test.ts`,
   `site.test.ts` hard-code the demo company's name and share image. They were changed to read `DEFAULT_LOCALE`,
   `siteName()` and `SITE.ogImage`. _Plugin:_ make those tests read the registry, as the rules already ask of new tests.
5. **English must carry Arabic's six plural forms.** `resources.test.ts` compares the key sets of every language, so a
   counted English key needs `_zero`, `_two`, `_few` and `_many` too. _Plugin:_ compare keys without the plural suffix,
   and let the validator check plural forms per language.

## Addresses and pages

6. **No way to keep an existing site's addresses.** The foundation's scheme is fixed: every language has a prefix and
   no address ends with a slash. The live site has English at `/` with no prefix and a slash at the end of every page,
   so every indexed address changes. _Plugin:_ an option for "default language without a prefix" and for the trailing
   slash in `canonicalPath`, or a documented redirect map for a site that moves to the foundation.
7. **`NAV` is the menu, the footer, the sitemap and the head registry at once.** A site with 19 guide pages cannot put
   every page in the header, yet every page route must have a `NAV` entry (a type check and a test enforce it). The
   header and footer now pick their own entries from `NAV`. _Plugin:_ separate "every page" (head, sitemap) from "the
   menu" (a flag or a second list).
8. **One slug level only.** `canonicalRedirectIfExists` handles `/<language>/<parent>/<slug>`; a rule file is
   `<group>/<name>` on the live site, so its address became one slug (`/rules/website-performance`).
9. **No content seam for data that comes from somewhere else at build time.** `content.md` covers local data files
   or an API behind a server function. This site reads the kit's repository at build time; where that data lives and
   how it is checked had to be decided without the rules.

## Look

10. **Dark-first is not possible without changing the theme logic.** The tokens follow the system (`light-dark()`),
    and the theme button forces one side. The live site is dark unless the visitor picks light.

## Removing what a site does not need

11. **Removing the contact form touches eight places**, one of them read-only for the kit (`deploy/nginx/site.conf`
    still rate-limits a server function that no longer exists): the env schema and its test, `env.server.ts`, the env
    check plugin, `vite.config.ts`, `.env.example`, the e2e specs, the bundle check. _Plugin:_ a recipe "a site with
    no form", like "Add a page".

## Found in the first attempt (a straight port), still open

12. No check stops an internal `<a href>` where a `<Link>` belongs.
13. No check for an animation that loops forever on a page nobody is touching.
14. The bundle budget accepts any number: nothing says how to set it from a measurement.
15. No prefetch of the likely next pages while the browser is idle (only `defaultPreload: 'intent'`).
16. The kit's rules load only when Claude Code runs inside the project folder. Work started from another folder (here,
    the plugin's repository) never sees them, and nothing says so.
17. Preloading the fonts (`PRELOAD_FONTS`) made the first paint slower on a slow phone in the port's measurement
    (1.5 s to 2.7 s). To be measured again on this build.
