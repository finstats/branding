// The candidates, drawn on the logos' own 64-unit grid as mask content: white is the mark at full strength, a white
// with opacity a quieter part of it, black cuts. The page paints the project's gradient through the mask, so one
// drawing serves the tile, both bare marks and every size. Each stays inside the bare mark's crop (12.7 to 52.7 across,
// 12 to 52 down), as the logos do.
//
// The question these answer (2026-10-09): FinMotion's mark pulls the eye from left to right into its name, because its
// frames fade in towards a tip that points at the word. What do FinStats, FinUI and the docs look like with that pull,
// each keeping its own idea (a chart, blocks, lines of a page)?

const W = '#fff';
const f = (n: number) => +n.toFixed(2);

// The play triangle every logo is drawn from: x 18.5 to its tip at 52.5, 17.5 either side of the middle.
const T = { x0: 18.5, tip: 52.5, h: 17.5 };
const half = (x: number) => T.h * (T.tip - x) / (T.tip - T.x0);
const edge = (y: number) => T.x0 + (T.tip - T.x0) * (1 - Math.abs(y - 32) / T.h);

const op = (o: number, inner: string) => `<g opacity="${o}">${inner}</g>`;
const rr = (x: number, y: number, w: number, h: number, r: number, fill = W) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${fill}"/>`;
const round = (w: number, inner: string) => `<g fill="${W}" stroke="${W}" stroke-width="${w}" stroke-linejoin="round">${inner}</g>`;
const tri = (x0: number, y0: number, x1: number, y1: number, w = 3) => round(w, `<path d="M${f(x0)} ${f(y0)} L${f(x1)} ${f((y0 + y1) / 2)} L${f(x0)} ${f(y1)}Z"/>`);
const line = (pts: [number, number][], w: number) => `<polyline points="${pts.map((p) => p.map(f).join(',')).join(' ')}" fill="none" stroke="${W}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/** A vertical slice of the play triangle, from x0 to x1. */
function slice(x0: number, x1: number) {
  const h0 = half(x0), h1 = half(x1);
  if (x1 >= T.tip - 0.01) return `M${f(x0)} ${f(32 - h0)} L${T.tip} 32 L${f(x0)} ${f(32 + h0)}Z`;
  return `M${f(x0)} ${f(32 - h0)} L${f(x1)} ${f(32 - h1)} V${f(32 + h1)} L${f(x0)} ${f(32 + h0)}Z`;
}
const slices = (cuts: [number, number][], ops = cuts.map(() => 1)) => cuts.map(([a, b], i) => op(ops[i]!, round(3, `<path d="${slice(a, b)}"/>`))).join('');

/** FinUI's blocks: columns of four, three, two and one, each column its own opacity and nudge. */
function blocks({ ops = [1, 1, 1, 1], dx = [0, 0, 0, 0], sizes = [7, 7, 7, 7], gap = 2.2, step = 9.2 }: { ops?: number[]; dx?: number[]; sizes?: number[]; gap?: number; step?: number } = {}) {
  let s = '', x = 15.4;
  for (let c = 0; c < 4; c++) {
    const n = 4 - c, b = sizes[c]!, H = n * b + (n - 1) * gap, y0 = 32 - H / 2;
    let col = '';
    for (let r = 0; r < n; r++) col += rr(x + dx[c]!, y0 + r * (b + gap), b, b, Math.min(2, b / 3.5));
    s += op(ops[c]!, col);
    x += c < 3 ? Math.max(step, b + gap) : 0;
  }
  return s;
}

/** The docs' lines of a page: seven lines whose right ends draw the triangle. */
const LINE_Y = [0, 1, 2, 3, 4, 5, 6].map((i) => 15.5 + i * 5.5);
const RAG = [1, .85, 1, 1, .9, 1, 1];

/** A drawing that might become a project's mark: `draw` answers its mask, `u` making its ids its own. */
export interface Candidate { id: string; name: string; idea: string; today?: boolean; draw: (u: number) => string }
export interface Project { key: string; name: string; candidates: Candidate[] }

export const PROJECTS: Project[] = [
  {
    key: 'finstats', name: 'FinStats',
    candidates: [
      { id: 'today', name: 'Sliced play', idea: 'Today: the play triangle cut into three chart bars.', today: true,
        draw: () => slices([[18.5, 27.5], [34, 42.5], [49, 52.5]]) },
      { id: 'building', name: 'Slices, building', idea: 'Today\'s three bars, each a little stronger than the one before, so the eye runs to the tip.',
        draw: () => slices([[18.5, 27.5], [34, 42.5], [49, 52.5]], [.35, .65, 1]) },
      { id: 'crescendo', name: 'Crescendo', idea: 'Three bars of a chart, each taller, then the play triangle they rise into.',
        draw: () => op(.4, rr(14, 27, 5.5, 10, 2.75)) + op(.65, rr(21.5, 22.5, 5.5, 19, 2.75)) + op(.85, rr(29, 18, 5.5, 28, 2.75)) + tri(37.5, 14, 52, 50) },
      { id: 'sparkline', name: 'Sparkline', idea: 'A line chart that climbs and turns into the play triangle\'s tip.',
        draw: () => op(.55, line([[14.5, 45], [22, 38], [28, 41], [35.5, 31]], 3.4)) + tri(36, 18, 52, 46) },
      { id: 'lean', name: 'Four slices, leaning', idea: 'The triangle cut finer, four bars fading in, so it reads as a chart going somewhere.',
        draw: () => slices([[16, 22.5], [26, 32.5], [36, 42.5], [46, 52.5]], [.3, .55, .8, 1]) },
    ],
  },
  {
    key: 'finui', name: 'FinUI',
    candidates: [
      { id: 'today', name: 'Blocks', idea: 'Today: the play triangle built from blocks, columns of four, three, two and one.', today: true,
        draw: () => blocks() },
      { id: 'building', name: 'Blocks, building', idea: 'The same blocks, each column stronger than the last: the tip is where it is going.',
        draw: () => blocks({ ops: [.35, .6, .85, 1] }) },
      { id: 'placing', name: 'Being placed', idea: 'The last two columns not quite home yet, a block at a time going in to the right.',
        draw: () => blocks({ dx: [-1.5, -1.5, 0, 2.5], ops: [.55, .8, 1, 1] }) },
      { id: 'growing', name: 'Growing', idea: 'Blocks that grow as the triangle narrows: four small, then three, then two, then one large.',
        draw: () => blocks({ sizes: [5.4, 7.2, 9, 11], gap: 2, ops: [.5, .7, .9, 1] }) },
      { id: 'snapping', name: 'Snapping in', idea: 'The tip block lands from the right, its outline left where it came from.',
        draw: () => blocks({ ops: [1, 1, 1, 0] }) + rr(43 + 2, 28.5, 7, 7, 2) + op(.3, rr(49.5, 28.5, 3, 7, 1.5)) },
    ],
  },
  {
    key: 'finmotion', name: 'FinMotion',
    candidates: [
      { id: 'today', name: 'Onion skin', idea: 'Today, and the one to match: the triangle and the two frames it just left.', today: true,
        draw: () => op(.2, tri(10, 17, 34, 47)) + op(.45, tri(18, 17, 42, 47)) + tri(26, 17, 50, 47) },
    ],
  },
  {
    key: 'docs', name: 'FinStats docs',
    candidates: [
      { id: 'today', name: 'Lines of a page', idea: 'Today: the play triangle as lines of text, ragged on the right.', today: true,
        draw: () => LINE_Y.map((y, i) => rr(17, y - 1.7, Math.max(4, (edge(y) - 17) * RAG[i]!), 3.4, 1.7)).join('') },
      { id: 'writing', name: 'Being written', idea: 'Each line in words, the words stronger towards the line\'s end: text arriving at the tip.',
        draw: () => LINE_Y.map((y, i) => {
          const len = Math.max(4, (edge(y) - 17) * RAG[i]!);
          const words = len > 26 ? [.36, .3, .34] : len > 12 ? [.55, .45] : [1];
          let x = 17, s = '';
          words.forEach((w, k) => { const wl = w * len - (k < words.length - 1 ? 1.6 : 0); s += op(f(.35 + .65 * (k + 1) / words.length), rr(x, y - 1.7, Math.max(3.4, wl), 3.4, 1.7)); x += wl + 1.6; });
          return s;
        }).join('') },
      { id: 'edge', name: 'Set to the edge', idea: 'The lines ragged on the left and set flush to the triangle\'s slope, so they all run into the point.',
        draw: () => LINE_Y.map((y, i) => { const x1 = edge(y), x0 = Math.min(x1 - 4, 17 + [6, 0, 9, 2, 7, 0, 5][i]!); return rr(x0, y - 1.7, x1 - x0, 3.4, 1.7); }).join('') },
      { id: 'fading', name: 'Fading in', idea: 'Today\'s lines, faint where they start and solid where they end.',
        draw: (u) => `<defs><linearGradient id="fd${u}" x1="17" x2="52.5" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".75" stop-color="#fff"/></linearGradient></defs>` +
          LINE_Y.map((y, i) => rr(17, y - 1.7, Math.max(4, (edge(y) - 17) * RAG[i]!), 3.4, 1.7, `url(#fd${u})`)).join('') },
      { id: 'caret', name: 'Caret', idea: 'Today\'s lines with the middle one still being typed: a caret at the tip, pointing at the name.',
        draw: () => LINE_Y.map((y, i) => (i === 3 ? rr(17, y - 1.7, 28, 3.4, 1.7) + rr(48.5, y - 6, 3, 12, 1.5) : rr(17, y - 1.7, Math.max(4, (edge(y) - 17) * RAG[i]!), 3.4, 1.7))).join('') },
    ],
  },
];
