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

## Size

12. **Every page's text is in the entry script of every page.** The foundation bundles all locale files, in every
    language, into the entry chunk (so server-rendered text is never a raw key). With this site's ~630 keys the entry
    is 112.5 KB gzip against the foundation's budget of 95.7 KB, and the home page 204 KB against 165 KB
    (`npm run check:bundle`). Arabic text alone is ~13,700 characters of the entry. The budget was **not** raised.
    _Plugin:_ load a page's own bundle with its route (the route chunk), keep only shared text in the entry.
13. **`check:bundle` measures pages the site does not have.** Its page list is the demo's (`/ar/news`,
    `/ar/contact`), so it fails on a 404 once the demo is gone; the recipe "Add a page" does not mention it.

## Styles and motion

14. **No pattern for a per-item value under `style-src 'self'`.** A stagger index or a bar height cannot be a `style`
    attribute; the pages use `:nth-child` classes, fixed fraction classes, or set CSS variables from a ref.
15. **"Transform and opacity only" removes two effects of the live site**: the title's colour drift
    (`background-position`) and bars filled by height.
16. **A resting loop restarts instead of pausing where it stood**: pausing needs `animation-play-state: paused
    !important` over every animation, and the kit's styles rule bans `!important`.
17. **Area stylesheets need `@layer components`**, or they beat utilities on the same element. Not documented.
18. **Shared components have no stylesheet of their own.** The console (used by the home and the guide) keeps its
    keyframes in `home.css`.
19. **Tokens lack what an identity needs**: an always-dark console surface, small fixed sizes (markers, dots), the
    sticky header height. Added to `tokens.css` where possible, otherwise the nearest utility.
20. **Nothing checks token contrast.** The first palette shipped a turquoise at 3.1:1 and `text-primary` (orange) is
    2.3:1 on light; axe only sees colours a page happens to use. _Plugin:_ a unit test over every text/background
    pair in `tokens.css`.
21. **`check:css` checks left/right only**: `translateX`, `transform-origin` and `linear-gradient(90deg)` pass and
    had to be mirrored by hand.

## Lint and rules that disagree

22. `jsx-a11y/prefer-tag-over-role` forbids `role="status"` and `role="search"`, but `accessibility.md` recommends
    `role="status"`, `<output>` takes phrasing content only, and Testing Library cannot find `<search>` by role.
23. `jsx-a11y/no-noninteractive-tabindex` forbids the `tabIndex={0}` that axe's `scrollable-region-focusable` asks
    for on a scrolling code block, so code and JSON blocks wrap instead of scrolling.
24. `jsx-a11y/anchor-has-content` flags the `<a/>` placeholder that `<Trans components>` needs (`i18n.md` recommends
    `<Trans>`).
25. The oxlint React rules (`set-state-in-effect`, `exhaustive-effect-dependencies`) are stricter than `react.md`
    says; `react.md` does not mention them.
26. `validate-i18n` flags any template literal inside any function called `t(`, also the content layer's own
    bilingual `t(en, ar)` helper that is not i18n.
27. "One feature never imports another" leaves the three legal pages with three copies of one small frame, and six
    copies of a "related links" row, because the shared guide blocks lack them.

## Tests and parallel work

28. The 404 heading must equal the 404 title (`routing.test.ts` hard-codes the words, `smoke.spec.ts` ties them), and
    `failedMeta` gives a failed page a title without the site name.
29. jsdom has no `matchMedia`, `ResizeObserver`, `IntersectionObserver` or `scrollTo`; `src/test/setup.ts` provides
    none and the testing rule does not say so.
30. While `vite dev` runs, the router plugin replaces a route file it sees empty with its scaffold ("Hello"), and
    rewrites route files (`EPERM rename .tanstack/tmp`). A route file must be written in one step.
31. `CLAUDE.md` and the rules still say "Arabic is the default" after the setup made English first.
32. There is no `src/shared/hooks/`, so shared hooks sit in `src/shared/components/`.

## Found in the first attempt (a straight port), still open

33. No check stops an internal `<a href>` where a `<Link>` belongs.
34. No check for an animation that loops forever on a page nobody is touching.
35. The bundle budget accepts any number: nothing says how to set it from a measurement.
36. No prefetch of the likely next pages while the browser is idle (only `defaultPreload: 'intent'`).
37. The kit's rules load only when Claude Code runs inside the project folder. Work started from another folder (here,
    the plugin's repository) never sees them, and nothing says so.
38. Preloading the fonts (`PRELOAD_FONTS`) made the first paint slower in the straight port (1.5 s to 2.7 s). On this
    build, with the foundation's preloads (one font in English, two in Arabic), the first paint on a slow phone is
    1.0 to 1.3 s: no longer a problem here.

## Share images

39. **One share image for every page and language.** `pageHead()` never passes an image to `seo()`, and the share
    image must be a PNG named in three places (`SITE.ogImage`, the static-file headers in `vite.config.ts`, two e2e
    specs, which named `/og-default.png`). The live site had one per guide page and an Arabic one; this build has one
    `og.png`.
40. **The e2e link check refuses `/en#install`**: its pattern for a language-prefixed link did not allow a hash.

## What the foundation got right (measured)

On a slow phone (4x CPU, slow network), this build against the live Astro site: blocking time 47 to 69 ms against
252 to 402 ms, and an idle page costs 1 to 63 ms of main thread a second against 61 to 323. Every one of the
foundation's checks and its 263 browser tests caught real problems during the rebuild (a page wider than a phone, a
layout shift of 0.33 on the home page, a contrast failure in a hidden card) before they shipped.

## Found while moving this site to plugin 1.18.0

The update was applied as a patch of the foundation's changes (`git apply --3way`), then the site switched on the
new options it needs: `ADDRESS = { prefixDefault: false, trailingSlash: true }` (the live addresses) and
`defaultTheme: 'dark'`. Page text now loads with its route: the entry script went from 112.5 KB to 93.8 KB gzip.

41. **The new oxlint setting for `no-noninteractive-tabindex` drops `tabpanel`.** `roles: ['region']` replaces
    the rule's default list, so a correct tab panel (`role="tabpanel" tabIndex={0}`) fails lint. The site removed
    `tabIndex` from its panel (allowed by the tabs pattern when the panel holds focusable content); the plugin
    should list `roles: ['tabpanel', 'region']`.
42. **The tests of the new options assume their defaults.** With a non-default `ADDRESS`, 21 unit tests (canonical
    redirect, site, seo, jsonld, sitemap, page head, header) and 65 e2e tests failed though the code was right: they
    wrote `/en/about` literally. They now build every URL through `toPublicPath`. Same for `defaultTheme`: the theme
    test expected no theme for an invalid saved value.
43. **The jsdom stubs in `src/test/setup.ts` were not `configurable`**, so a test that stubs `IntersectionObserver`
    itself (`vi.stubGlobal`) failed with "Cannot redefine property".
44. **`check:bundle` still lists the demo's pages** (`/ar`, `/ar/news`, `/ar/contact`) in their internal spelling:
    with the old addresses switched on, `/ar` answers 301. The list should come from `PAGES`/`NAV` in the public
    spelling.
45. **The wider `check:css` flags deliberate, mirrored rules** (a gradient with its `[dir=rtl]` twin, a symmetric
    grid, a light sweep). `physical-css-ok` works, but the formatter wraps a long line and moves the comment off
    it, so the opt-out has to stay short.
46. **The token-contrast test found a real problem**: the light orange (`#d97757`) is 2.3 to 2.8:1 as text on the
    light surfaces. The light primary is now `#9a4424` with white text (6.5:1); dark is unchanged.
47. **A real bug in 1.18.0's address rewrite: the router redirected on its own.** TanStack Start answers 307 when
    the request path differs from the router's output rewrite, and `toPublicPath(toInternalPath(p))` changes any
    path not already in public form. So `/zz`, `/xx/docs` or `/en/Nothing` got a 307 to another URL that then
    answered 404, a lowercase escape (`%d9`) redirected to itself in a loop, and a POST to `/AR/docs` was
    redirected. The site's `routerPublicPath` writes the asked path back exactly as asked; only the server's 301
    redirects, once, and a URL that names nothing is a direct 404. Unit tests cover every style.
48. **With every language prefixed and trailing slashes, "/" redirected twice** (`/en`, then a 301 to `/en/`):
    `redirectToLocale` now writes its target with `toPublicPath`.
49. **1.18.0's deeper slug routes take one depth per parent, but the live rule addresses have two**
    (`/rules/website/performance/` and `/rules/dashboard/next/routing/`). The site widened `SlugRoute.segments`
    to `number | readonly number[]` (`rules: { segments: [2, 3], resolve }`), with one route file per depth
    (`rules/$group/$name.tsx`, `rules/$group/$variant/$name.tsx`); a segment holding an escaped slash (`%2F`) is not
    redirected and the loader answers it 404, so a slug is never served from an address of the wrong depth.
    `routing-head.test.ts` checks the route depth against the listed depths. The plugin should ship the same.

## Found while copying the old design the foundation's way

50. **`light-dark()` takes colours only**, so the old `rgb(var(--ink-rgb) / a)` triplets cannot live in the one
    palette; they became `color-mix()` or separate tokens.
51. **The role token `--accent` collides with a brand's own `--accent`.** Here the brand's orange is `--accent` and
    the foundation's accent role (turquoise) had to be pointed at `--turq`; every raw `var(--accent)` written before
    changed colour.
52. **Inset, height and background-size transitions cannot be copied** under "transform and opacity only": the
    floating header jumps into place, underline lines appear instead of growing.
53. **The 400-line limit split one stylesheet into five** (`chrome-header.css`, `chrome-nav.css`,
    `chrome-footer.css`, `chrome-board.css`), with no recipe for where area stylesheets live.
54. **One flat `@layer components` cannot reproduce a site that used several cascade layers.** The guide's copied
    CSS needed nested sublayers (`components.guide-shared`, `guide-page`, `guide-skin`, ...), which the rules do not
    mention.
55. **Tailwind's preflight silently removes the link underline** the old CSS relied on; a faithful copy must put it
    back.
56. **The rules disagree on loading an area stylesheet**: `styles-tokens.md` says the component imports it, and
    `import/no-unassigned-import` rejects a bare CSS import. The way that works is a `?url` link in a route's
    `head()`, which the rules do not show.
57. **Per-area CSS matters for size**: with all area CSS in the entry stylesheet every page paid for the home
    page's 174 KB of rules; splitting it (a link per area from the language layout) cut the home page by 16 KB
    gzip and the guide pages by 29 KB.
58. **A bundle budget that rises with the design needs a rule.** Copying the old design added 14 KB (home) and
    12 KB (guide) of gzip; the budget was set from the measurement plus 4% with the reason written beside it, as
    the recipe asks, and the entry did not grow.
59. **`oxlint-disable` comments creep in from copied markup**: three appeared (`role=status` holding paragraphs,
    `role=region` on a `<pre>`, a click handler on a `<div>`) and were replaced by `<output>`, a named `<section>`
    and a handler on the links. The lint is right every time; copied markup needs reshaping, not disabling.
60. **A timing test is flaky under load**: `selection-copy.test.tsx` failed once in a full run and passed three
    times alone and twice in full runs.
61. **The axe tests measure a text that is still fading in.** A page with entry animations (opacity from 0) failed
    the contrast rule now and then, depending on how long the load took: the same test passed and failed on the
    same commit. The specs now wait until every animation that ends has finished (`getAnimations()`, infinite ones
    ignored) before they analyse; the starters' axe specs got the same wait (plugin 1.19.0).
62. **A header or logo that jumps was not checked by anything.** The foundation had a CLS test (the browser's
    score) but nothing for the shifts the user sees: a bar that changes shape on scroll, a logo at another edge on
    another page. `e2e/ui/steady-frame.spec.ts` compares the header's box before and after a scroll and the logo's
    start edge across every page (direction-aware); the `layout-shift` and `one-layout` skills say how to look.
63. **Dimming a block for "not yet" can fail contrast.** A step list that faded the steps not yet reached to 55%
    opacity failed axe on the dimmed text. The state is carried by the node, the thread and the border instead;
    opacity below 1 on text needs the contrast test, not just the eye.
64. **A scrollable code box with nothing that says it scrolls looks cut off.** The guide's long commands scrolled
    sideways on a phone (a focusable region), and a reader saw a command that ended in the middle of a word. They
    wrap now; scrolling inside a box is for a data table, not a command someone has to read to the end.
