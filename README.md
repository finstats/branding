<p align="center"><img src="assets/svg/finstats-logo.svg" width="88" height="88" alt=""></p>

# FinStats Branding

How [FinStats](https://github.com/finstats/finstats), [FinUI](https://github.com/finstats/finui),
[FinMotion](https://github.com/finstats/finmotion), [the docs](https://github.com/finstats/docs) and
[the QA suites](https://github.com/finstats/qa) look and speak: the five logos and every file of them, their colours,
the type and the words.

| Light | Dark |
|---|---|
| <img src="assets/svg/finstats-mark-light.svg" width="40" alt="FinStats"> <img src="assets/svg/finui-mark-light.svg" width="40" alt="FinUI"> <img src="assets/svg/finmotion-mark-light.svg" width="40" alt="FinMotion"> <img src="assets/svg/docs-mark-light.svg" width="40" alt="FinStats docs"> <img src="assets/svg/qa-mark-light.svg" width="40" alt="Quality Assurance"> | <img src="assets/svg/finstats-mark-dark.svg" width="40" alt="FinStats"> <img src="assets/svg/finui-mark-dark.svg" width="40" alt="FinUI"> <img src="assets/svg/finmotion-mark-dark.svg" width="40" alt="FinMotion"> <img src="assets/svg/docs-mark-dark.svg" width="40" alt="FinStats docs"> <img src="assets/svg/qa-mark-dark.svg" width="40" alt="Quality Assurance"> |
| <img src="assets/svg/finstats-wordmark-light.svg" height="28" alt="The FinStats wordmark"> | <img src="assets/svg/finstats-wordmark-dark.svg" height="28" alt="The FinStats wordmark"> |

- **The site**: these guidelines as one page made of FinUI, an overview and seven pages switched without a reload:
  `#/logos`, `#/wordmark`, `#/icons`, `#/colour`, `#/type`, `#/files` and `#/rules`. Published at <https://finstats.github.io/branding/>.
- **The documentation** of FinStats, FinUI and FinMotion is at <https://finstats.no/>.
- **The files**: every logo and wordmark as SVG in `assets/svg/` and as PNG in `assets/png/`.

The site is built with FinUI checked out beside this repository (`../finui`, or `FINUI_DIR`), and bundled with esbuild:

```sh
npm ci                          # once: the build's own packages, as package-lock.json pins them
tools/serve.sh                  # builds the site with FinUI from ../finui, then http://localhost:8097/
tools/render-png.sh             # every logo's PNGs from its SVG (needs resvg)
python3 tools/make-wordmarks.py # the wordmarks, drawn from Inter (needs fonttools, brotli, uharfbuzz)
tools/render-png.sh --check     # fails if a PNG no longer matches its SVG
```

## Files and formats

| Format | Ground | Use for |
|---|---|---|
| **SVG** | Transparent; the tile brings its own | Websites, READMEs, favicons, print, any size. The master of every logo. |
| **PNG** | Transparent; the tile brings its own | Anywhere an SVG is not accepted. Rendered from the SVG, never edited. |

| Form | File | Use |
|---|---|---|
| The rounded tile | `<project>-logo` | Where the logo stands alone: a README, a favicon, an app icon |
| Bare, light grounds | `<project>-mark-light` | Inside a page in the light theme |
| Bare, dark grounds | `<project>-mark-dark` | Inside a page in the dark theme |
| Wordmark | `<project>-wordmark-light`, `-wordmark-dark` | The mark and the name, where the name cannot be set as text: a banner, a slide, a social image |

`<project>` is `finstats`, `finui`, `finmotion`, `docs` or `qa`. A PNG adds its size: `assets/png/finui-logo-180.png`; a wordmark's is its height, `finui-wordmark-light-128.png`.

### Repository structure

```
branding/
├── assets/
│   ├── svg/           every logo as .svg: the masters
│   └── png/           every logo as .png at 16, 32, 48, 64, 128, 180, 192, 256, 512 and 1024 px (generated)
├── tokens/            brand.css: the logos' hues (interface colours are FinUI's tokens.css)
├── site/              the guidelines in TSX on FinUI: app.tsx (the shell), pages.tsx (the words), parts.tsx, site.css (layout only)
├── mockups/           candidates for a logo, built only for a local look (tools/serve.sh), never published
├── tools/             render-png.sh, make-wordmarks.py, build-site.mjs and serve.sh
└── .github/workflows/ pages.yml: the site, built and published on every push to main
```

## Licence

GPL-3.0-only, as FinStats, FinUI and FinMotion (`LICENSE`).
