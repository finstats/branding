# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The brand of FinStats, FinUI, FinMotion, the docs and the QA suites: the masters of the five logos, every PNG of them, and the
guidelines as a static site (`site/`), published by GitHub Pages. It sits beside the checkouts of the repositories it
serves: `finstats`, `finui`, `finmotion`, `docs` and `qa`, each in the folder next to this one (`../finui` and so on).

It is called **FinStats Branding**, so written wherever a person reads it (the site's top bar, its title, the README);
`finstats/branding` is the repository on GitHub, and `FinBranding` the folder it is checked out in.

**The logos' masters live here.** The other repositories keep byte-identical copies of the three SVGs their README,
favicon and pages use, and nothing else of the brand:

| repository | keeps |
|---|---|
| finstats | `web/assets/logo.svg`, `mark-light.svg`, `mark-dark.svg` (plus `apple-touch-icon.png` and `web/favicon.ico`) |
| finui | `logo.svg`, `mark-light.svg`, `mark-dark.svg` at the root |
| finmotion | `site/logo.svg`, `mark-light.svg`, `mark-dark.svg` |
| docs | `docs/assets/logo.svg`, `mark-light.svg`, `mark-dark.svg` |
| qa | `logo.svg`, `mark-light.svg`, `mark-dark.svg` at the root |

A change to a logo starts here: edit the SVG, run `tools/make-wordmarks.py` and `tools/render-png.sh`, then copy the SVG into each repository that
keeps it and commit there, in the same sitting. PNGs at every size live here only; a code repository does not get a
`logo/` folder again.

## Commands

```sh
npm ci                          # once: esbuild, Preact and the types, as package-lock.json pins them
tools/serve.sh                  # builds into _site/ with FinUI from ../finui, then http://localhost:8097/ (PORT=…)
node tools/build-site.mjs <dir> # the site into <dir> (FINUI_DIR for another FinUI checkout)
npm run check                   # the types, of the site and of the FinUI components it uses
tools/render-png.sh [project]   # PNGs from the SVGs with resvg: squares 16 to 1024 px, wordmarks 32 to 512 px tall
python3 tools/make-wordmarks.py # the wordmark SVGs, from the bare marks and Inter (fonttools, brotli, uharfbuzz)
tools/render-png.sh --check     # fails if a PNG differs from what its SVG renders
```

The site is TypeScript and JSX written as React and run on Preact, bundled by esbuild, the way FinUI's and FinMotion's
own sites are built; those three packages are the only dependencies, and only for the build. FinUI is not a package:
the build reads its components from the checkout beside this one (`@/components/ui/*`), joins its stylesheets into
`finui/finui.css` and brings the fonts `base.css` names. The FinUI it needs is the TypeScript one (`components/ui/`);
`.github/workflows/pages.yml` checks out FinUI's `dev` branch, where that lives until FinUI releases it to `main`.

## Layout

One name, every format: each asset is `<project>-<form>`, once per format folder.

```
assets/svg/<project>-<form>.svg          the masters (form: logo, mark-light, mark-dark, wordmark-light, wordmark-dark)
assets/png/<project>-<form>-<size>.png   rendered from them, 16 to 1024 px
tokens/brand.css                         the logos' hues, the only colour literals in this repository
site/                                    the guidelines; tools/build-site.mjs bundles them with FinUI
tools/                                   render-png.sh, make-wordmarks.py, build-site.mjs, serve.sh
mockups/                                 candidates for a logo, local only (see below)
.github/workflows/pages.yml              builds the site on every push to main and publishes it
```

## The rules the guidelines hold

Decided by the owner, and the page must stay true to them:

- **One glyph and one hue per project**, chosen 2026-10-08 from mockups: FinStats the sliced
  play in violet, FinUI blocks in teal, FinMotion onion skin in amber, the docs lines of a page in blue; and on
  2026-12-18 the QA suites hazard tape (the triangle filled with caution stripes) in hi-vis lime. Always a
  gradient. A new glyph or hue is the owner's choice from mockups, never settled in passing.
- **The bare mark inside a page, the rounded tile where it stands alone** (README, favicon). One file per theme,
  swapped by CSS `display`, never a filter.
- **The name beside the mark is Inter**, whatever font a FinUI preset picks.
- **The names are written FinStats, FinUI, FinMotion, FinUI create**; lowercase only as identifiers.
- **The wordmark is drawn, never retyped**: the bare mark and the name as Inter's outlines, set as FinUI's top bar sets
  the brand (750, 19/22 of the mark, -0.03 em, 8/22 apart). In a page the name stays text; the wordmark is for where
  text cannot go. A changed mark means `tools/make-wordmarks.py` again. Its weight (750 against the sidebar's 650) is
  the owner's to confirm.
- **The logo is not the accent.** Interface colours are FinUI's tokens (washi paper by day, Obsidian by night).
- Rules added here, not inherited: a quarter of the tile's width of clear room, 16 px as the smallest size.

## The site

**Made of FinUI**, as FinMotion's site is: every part a person sees is one of FinUI's components (top bar, theme
switch, hero, page and section headers, the sections list, cards, theme frames for the grounds, tables, swatches,
copy buttons, callouts, badges). `site.css` only places them and sizes the logos: no colour, edge or type of its own.
A thing FinUI does not draw is a reason to ask, not to style one by hand.

**Shaped as a brand site**: one page, an overview and seven pages (Logos, Wordmark, Icons, Colour, Type,
Files, Rules) switched by the hash without a reload. `#/<page>/<section>` opens a page at a section, and every
section's id is `<page>-<section>`. The overview is a brand page: the logos with their downloads first, the wordmark,
clear space and size, colour, icons, do and don't, which file to use, the pages, the status. Each page opens with a numbered chip,
a statement as its title and a line under it, then its numbered sections with FinUI's sections list beside them.
Keys: `1` to `7` open the pages, `0` the overview, `[` and `]` step. The top bar also leads to the mockups (in a local build) and to the
documentation at <https://finstats.no/>.

**Every rule is shown, not only said** (the owner, 2026-10-09: the pictures of what not to do are what they liked):
each do and don't is a card with a picture of it (`PICTURES` in pages.tsx), on the overview, the Logos and Wordmark
pages and all of them on Rules. **No dead space**: a grid holds a count that fills its rows (add or drop an item, or
use `<Fill>`), colours are strips and tables rather than tall cards, and a card never sits beside an empty one.

- `app.tsx` is the shell and the router, `pages.tsx` every word, `parts.tsx` the arrangements both use; `shell.tsx`
  holds what the mockups share (the top bar, the theme, how a page starts), `main.tsx` starts the page and
  `as-react.ts` puts right the few attributes Preact writes otherwise than React.
- Swatches read each token's day and night value from FinUI's `tokens.css` at runtime, so no interface hex is written
  into the page; FinUI's stylesheets have loaded before anything is drawn.
- The page loads nothing from another host: FinUI's fonts come with the build.
- Everything is JSX on FinUI's components, never `innerHTML` or `dangerouslySetInnerHTML`, as in FinStats.
- `npm run check` (tsc) passes, FinUI's components included.

## Mockups

Candidates for a logo live in `mockups/`. They are built only by `tools/serve.sh` (`build-site.mjs --mockups`), at
`/mockups/` beside the guidelines and with a link in the top bar, and never on the published site, which shows the brand as it is
and nothing still being decided (no status list, no "waits on the owner") and made of FinUI the same
way (the top bar, cards, theme frames; `mockups.css` places them). `glyphs.ts` draws each candidate on the logos' 64-unit
grid as a mask, inside the bare mark's crop, and the page paints the project's gradient through it, reading the stops
from `tokens/brand.css`; a project's "today" card shows its real file. A candidate is never used anywhere until the
owner picks it: then its SVGs are drawn into `assets/svg/`, the PNGs and wordmarks rendered, and the guidelines follow.
Mockups live here and nowhere else (FinStats refuses mockups of its own). `mockups.tsx` is the page, `main.tsx` starts it.

## No em-dashes

**No em-dash is used anywhere in the fin\* repositories** (FinStats, FinUI, FinMotion, docs and this one): not in
the page, code, comments or commit messages (the owner's decision, 2026-10-07). Where a sentence wants one, rewrite the
sentence: a full stop, a colon, a semicolon, commas, parentheses or a joining word. Another dash in its place (a hyphen,
an en dash, two hyphens) or an escape for the character is not a rewrite. The page's own "don't" example says so in
words and never shows the character.

## Git conventions

The same as FinStats:

- Conventional-commit subjects with a scope where one fits: `feat(logos):`, `feat(site):`, `docs:`, `chore:`. The
  subject says what changed; the body says why.
- **No LLM attribution of any kind**: no `Co-Authored-By:` for Claude or any model, no session link, no "Generated
  with…" line, in a commit message or anywhere else, whatever a tool defaults to.
- One logical change per commit, standing on its own; commit as work lands.
- **Never push unless explicitly told to.** The remote is `github.com/finstats/branding`; a push to `main` publishes
  the site.
- One commit identity, the repository's usual author.

## Licensing

GPL-3.0-only, as FinStats, FinUI and FinMotion (`LICENSE`).
