// The guidelines site, built the way FinMotion's is: plain files any static server can hand out, from any folder of it
// (every address in them is relative). It is made of FinUI, so it is built from a FinUI checkout (beside this repository,
// or FINUI_DIR; the pages workflow checks one out) as well as from this one:
//
//   index.html         the guidelines (site/index.html), their script and layout bundled in built/
//   mockups/           candidates for a logo (mockups/index.html), bundled the same way: only with --mockups, for a
//                      local look (tools/serve.sh); the published site has no mockups
//   finui/             FinUI's stylesheets joined in finui.css, the fonts they name, and FinUI's licence
//   assets/            every logo file, as the pages link to them
//   tokens/            the logos' hues
//   third-party.txt    whose code is in the bundles besides ours and FinUI's
//
// npm ci once, then node tools/build-site.mjs <folder> [--mockups]
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const root = path.resolve(import.meta.dirname, '..');

/** Each page: its template, and where it is published. A template names its files as the published page reaches them. */
const ALL_PAGES = [['site/index.html', 'index.html'], ['mockups/index.html', 'mockups/index.html']];
/** What is copied as it is: the logos, and their hues. */
const COPIED = ['assets', 'tokens'];

const ADDRESS = /(?<=<(?:link rel="stylesheet" href|script type="module" src)=")([^"]+)/g;
/** A few characters that change when the text does, so that a browser never shows an old file under a new page. */
const stamp = (text) => createHash('sha256').update(text).digest('hex').slice(0, 10);

/** A registry's stylesheets as one, in its order: the foundation first, then each component's. */
const joined = ({ foundation, components }, read) =>
  [...foundation, ...components.flatMap(({ files }) => files)].filter((f) => f.endsWith('.css'))
    .map((f) => `/* ${f} */\n${read(f).trimEnd()}\n`).join('\n');

/** Whose code is in the bundles besides our own: each package, its version and licence, and the licence as it came with it. */
function notice(metafile) {
  const folders = new Set(Object.keys(metafile.inputs).map((file) => /^.*node_modules\/(?:@[^/]+\/)?[^/]+/.exec(file)?.[0]).filter(Boolean));
  return [...folders].sort().map((folder) => {
    const dir = path.join(root, folder);
    const { name, version, license, repository } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    const address = String(repository?.url ?? repository ?? '').replace(/^git\+|\.git$/g, '').replace(/^(?=[\w-]+\/[\w.-]+$)/, 'https://github.com/');
    const text = fs.readdirSync(dir).find((file) => /^licen[sc]e/i.test(file));
    if (!text) throw new Error(`${name} ships no licence file: say how it may be passed on before it is bundled`);
    return `${name} ${version}, ${license}, ${address}\n\n${fs.readFileSync(path.join(dir, text), 'utf8').trim()}\n`;
  }).join(`\n${'-'.repeat(78)}\n\n`);
}

/** Bundles `entries` (files of this repository) into `out`/built, each under a name that changes with what is in it;
 *  answers those names by the file they were made of. It runs on Preact, under React's name: the same components as
 *  FinUI's own site, a tenth of the download. */
async function bundle(out, finui, entries, mockups) {
  const { metafile } = await esbuild.build({
    entryPoints: entries,
    outdir: path.join(out, 'built'),
    entryNames: '[dir]/[name]-[hash]',
    chunkNames: 'chunk-[hash]',
    absWorkingDir: root,
    bundle: true,
    splitting: true,
    format: 'esm',
    target: 'es2023',
    minify: true,
    metafile: true,
    define: { 'process.env.NODE_ENV': '"production"', __MOCKUPS__: JSON.stringify(mockups) },
    alias: { react: 'preact/compat', 'react-dom': 'preact/compat' },
    tsconfigRaw: { compilerOptions: { jsx: 'react-jsx', paths: { '@/components/ui/*': [path.join(finui, 'components/ui/*')] } } },
    logLevel: 'error',
    banner: { js: '/*! With code of others: see third-party.txt on this site. */' },
  });
  fs.writeFileSync(path.join(out, 'third-party.txt'), notice(metafile));
  const made = Object.entries(metafile.outputs).filter(([, { entryPoint }]) => entryPoint);
  return new Map(made.map(([file, { entryPoint }]) => [entryPoint, path.relative(out, path.join(root, file))]));
}

export async function build(folder, { finui: checkout = process.env.FINUI_DIR || path.join(root, '../finui'), mockups = false } = {}) {
  const PAGES = ALL_PAGES.filter(([template]) => mockups || !template.startsWith('mockups/'));
  const out = path.resolve(folder);
  const finui = path.resolve(checkout);
  if (!fs.existsSync(path.join(finui, 'registry.json'))) throw new Error(`no FinUI checkout at ${finui} (put it beside FinBranding, or set FINUI_DIR)`);
  if (!fs.existsSync(path.join(finui, 'components/ui'))) throw new Error(`the FinUI at ${finui} has no components/ui/: an older FinUI than this site is made of`);

  const reader = (dir) => (file) => fs.readFileSync(path.join(dir, file), 'utf8');
  const read = reader(root);
  const readUi = reader(finui);
  const write = (file, text) => {
    fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
    fs.writeFileSync(path.join(out, file), text);
  };
  const copy = (from, to) => fs.cpSync(from, path.join(out, to), { recursive: true });

  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  for (const f of COPIED) copy(path.join(root, f), f);
  const css = joined(JSON.parse(readUi('registry.json')), readUi);
  write('finui/finui.css', css);
  copy(path.join(finui, 'LICENSE'), 'finui/LICENSE');
  // The fonts every page brings: the faces base.css names, and their licences.
  const fonts = [...new Set([...readUi('base.css').matchAll(/fonts\/([A-Za-z0-9._-]+)/g)].map(([, font]) => font))];
  for (const font of fonts) copy(path.join(finui, 'fonts', font), `finui/fonts/${font}`);

  // What each template names, as a file of this repository: its address read from where the page is published.
  const named = (template, page) => [...read(template).matchAll(ADDRESS)].map(([file]) => path.posix.join(path.posix.dirname(page), file));
  const wanted = new Set(PAGES.flatMap(([template, page]) => named(template, page)));
  const built = await bundle(out, finui, [...wanted].filter((file) => /^(site|mockups)\//.test(file)), mockups);
  // A file that keeps its name is told from an older one by its query.
  built.set('finui/finui.css', `finui/finui.css?v=${stamp(css)}`);
  for (const f of wanted) if (f.startsWith('tokens/')) built.set(f, `${f}?v=${stamp(read(f))}`);

  for (const [template, page] of PAGES) write(page, filledIn(read(template), template, page, built));
}

/** A template as it is published at `page`: without its comments, and with the built files in place of those it names. */
function filledIn(html, template, page, built) {
  const here = path.posix.dirname(page);
  return html
    .replace(/\s*<!--[\s\S]*?-->/g, '')
    .replace(ADDRESS, (file) => {
      const wanted = path.posix.join(here, file);
      if (!built.has(wanted)) throw new Error(`${template} names ${file}, which was not built`);
      return path.posix.relative(here, built.get(wanted));
    });
}

if (import.meta.main) {
  const [folder] = process.argv.slice(2).filter((a) => a !== '--mockups');
  if (!folder) {
    console.error('node tools/build-site.mjs <folder> [--mockups]');
    process.exit(1);
  }
  try {
    await build(folder, { mockups: process.argv.includes('--mockups') });
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
  console.log(`the site is in ${folder}`);
}
