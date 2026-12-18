// What every page of the guidelines is made of: the projects and their files, and small arrangements of FinUI's own
// components (a ground is FinUI's ThemeFrame, a table its PlainTable, a verdict its Status). Nothing here draws a colour,
// an edge or a type of its own; site.css only places what FinUI draws.

import type { ReactNode } from 'react';
import { Status } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CodeBlock } from '@/components/ui/code-block';
import { CopyButton } from '@/components/ui/copy';
import { PlainTable } from '@/components/ui/data-table';
import { Icon } from '@/components/ui/icon';
import { SectionHeader } from '@/components/ui/page-header';
import { Swatch } from '@/components/ui/swatch';
import { ThemeFrame } from '@/components/ui/theme-frame';

export type Scheme = 'light' | 'dark';

export interface Project { key: string; name: string; short?: string; what: string; glyph: string; hue: string }
export const PROJECTS: Project[] = [
  { key: 'finstats', name: 'FinStats', what: 'The app: playback statistics for Jellyfin.', glyph: 'The sliced play: the triangle cut into three chart bars.', hue: 'Violet' },
  { key: 'finui', name: 'FinUI', what: 'The components FinStats is built from.', glyph: 'Blocks: the triangle as columns of four, three, two and one.', hue: 'Teal' },
  { key: 'finmotion', name: 'FinMotion', what: 'How FinUI moves, put on top of it.', glyph: 'Onion skin: the triangle and the two frames it just left.', hue: 'Amber' },
  { key: 'docs', name: 'FinStats docs', short: 'Docs', what: 'The documentation of all three.', glyph: 'Lines of a page: the triangle as ragged lines of text.', hue: 'Blue' },
  { key: 'qa', name: 'Quality Assurance', short: 'QA', what: 'The test suites of all three.', glyph: 'Hazard tape: the triangle filled with caution stripes.', hue: 'Hi-vis lime' },
];
export interface Form { key: string; name: string; where: string; scheme: Scheme }
export const FORMS: Form[] = [
  { key: 'logo', name: 'On the rounded tile', where: 'Where the logo stands alone: a README, a favicon, an app icon.', scheme: 'light' },
  { key: 'mark-light', name: 'Bare, for light grounds', where: 'Inside a page in the light theme: a sidebar, a top bar, a header.', scheme: 'light' },
  { key: 'mark-dark', name: 'Bare, for dark grounds', where: 'Inside a page in the dark theme.', scheme: 'dark' },
];
export const SIZES = [16, 32, 48, 64, 128, 180, 192, 256, 512, 1024];
export const WORDMARKS: Form[] = [
  { key: 'wordmark-light', name: 'Wordmark, for light grounds', where: 'The name as a picture, on a light ground.', scheme: 'light' },
  { key: 'wordmark-dark', name: 'Wordmark, for dark grounds', where: 'The name as a picture, on a dark ground.', scheme: 'dark' },
];
export const HEIGHTS = [32, 64, 128, 256, 512];

export const svg = (p: string, form: string) => `assets/svg/${p}-${form}.svg`;
export const png = (p: string, form: string, size: number) => `assets/png/${p}-${form}-${size}.png`;
/** The address a file has where this page is served, for a copy button. */
export const address = (path: string) => new URL(path, location.href).href;

export const Img = ({ src, size, alt = '' }: { src: string; size: number; alt?: string }) =>
  <img src={src} width={size} height={size} alt={alt} decoding="async" />;
/** A wordmark at a height; its width follows. */
export const Wordmark = ({ p, theme, height = 32, alt = '' }: { p: string; theme: Scheme; height?: number; alt?: string }) =>
  <img className="site-wordmark" src={svg(p, `wordmark-${theme}`)} height={height} alt={alt} decoding="async" />;
/** A project's bare mark as a page wears it: both files, site.css showing the one that fits the theme. */
export const Marks = ({ p, size = 22 }: { p: string; size?: number }) => (
  <>
    <img className="site-logo site-logo--light" src={svg(p, 'mark-light')} width={size} height={size} alt="" />
    <img className="site-logo site-logo--dark" src={svg(p, 'mark-dark')} width={size} height={size} alt="" />
  </>
);
/** The mark and the name, set as FinUI's top bar sets them. */
export const Lockup = ({ p, name, theme = null }: { p: string; name: string; theme?: Scheme | null }) => (
  <span className="fui-top-bar__brand">{theme ? <Img src={svg(p, `mark-${theme}`)} size={22} /> : <Marks p={p} />}{name}</span>
);

/** A ground: washi paper or Obsidian, whatever the page's own theme is (FinUI's ThemeFrame). */
export const Ground = ({ scheme, children }: { scheme: Scheme; children?: ReactNode }) =>
  <ThemeFrame scheme={scheme} className="site-ground">{children}</ThemeFrame>;
export const Pair = ({ light, dark }: { light: ReactNode; dark: ReactNode }) => (
  <div className="site-pair"><Ground scheme="light">{light}</Ground><Ground scheme="dark">{dark}</Ground></div>
);

type Holder = { children?: ReactNode };
export const Grid = ({ n, children }: Holder & { n: 2 | 3 | 4 }) => <div className={`site-grid site-grid--${n}`}>{children}</div>;
export const Stack = ({ children }: Holder) => <div className="site-stack">{children}</div>;
export const Row = ({ children }: Holder) => <div className="site-row">{children}</div>;
/** Cards that fill their row: however many there are, the last row has no hole. */
export const Fill = ({ children }: Holder) => <div className="site-fill">{children}</div>;
export const Mono = ({ children }: Holder) => <span className="mono">{children}</span>;
export const Muted = ({ children }: Holder) => <span className="muted">{children}</span>;

/** A part of a page: its number and title, the line under it, and what it holds. */
export const Section = ({ id, n, title, sub, children }: Holder & { id: string; n: string; title: string; sub?: string | null }) => (
  <section className="site-section" id={id}>
    <SectionHeader title={<><span className="muted mono">{n}</span> {title}</>} sub={sub} />
    {children}
  </section>
);

/** A table as FinUI draws one, in a flush card. */
export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  const columns = head.map((header, i) => ({ key: String(i), header, cell: (row: ReactNode[]) => row[i] }));
  return <Card flush><PlainTable rows={rows} columns={columns} rowKey={(_, i) => i} /></Card>;
}

export const Verdict = ({ ok }: { ok: boolean }) =>
  <Status tone={ok ? 'good' : 'critical'} icon={ok ? 'check' : 'x'}>{ok ? 'Do' : 'Don’t'}</Status>;
export const Rule = ({ ok, title, text }: { ok: boolean; title: string; text: string }) =>
  <Card title={<span className="site-titled"><Verdict ok={ok} />{title}</span>} sub={text} />;
/** A sentence to write, or one not to. */
export const Example = ({ ok, text }: { ok: boolean; text: string }) =>
  <div className="site-example"><Verdict ok={ok} /><span>{text}</span></div>;

export const Download = ({ path, label }: { path: string; label: string }) =>
  <Button size="sm" href={path} download=""><Icon name="download" size={13} />{label}</Button>;
export const CopyLink = ({ path }: { path: string }) => <CopyButton text={address(path)} label="Copy the link" />;
export const Code = ({ label, panes }: { label: string; panes: [string, string, string][] }) =>
  <CodeBlock label={label} panes={panes.map(([key, name, text]) => ({ key, label: name, text: `${text}\n` }))} />;

/** What a token is in one theme, read from FinUI's tokens as this page has them. */
export function tokenValue(token: string, scheme: Scheme) {
  const frame = document.createElement('div');
  frame.className = `fui-theme-frame fui-theme-frame--${scheme} site-probe`;
  frame.style.colorScheme = scheme; // said here too, so the value never waits on the frame's rule
  const probe = frame.appendChild(document.createElement('span'));
  probe.style.color = `var(${token})`;
  document.body.append(frame);
  const v = getComputedStyle(probe).color;
  frame.remove();
  const m = v.match(/[\d.]+/g);
  if (!m) return v;
  // rgb() says 0 to 255; a color-mix() token comes back as color(srgb r g b / a), 0 to 1.
  const unit = v.startsWith('color(') ? 255 : 1;
  const [r = 0, g = 0, b = 0] = m.slice(0, 3).map((n) => Number(n) * unit);
  const a = m[3] == null ? 1 : Number(m[3]);
  const hex = `#${[r, g, b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;
  return a < 1 ? `${hex} at ${Math.round(a * 100)}%` : hex;
}

/** A value with its copy button beside it, as FinUI's copy sets one in a row. */
export const ValueRow = ({ v }: { v: string }) => <span className="fui-copy__row"><Mono>{v}</Mono><CopyButton text={v} label={`Copy ${v}`} /></span>;

/** Tokens as blocks of colour on one ground, each named under it. */
export const Strip = ({ scheme, tokens, columns = 8, names = true }: { scheme: Scheme; tokens: [string, string][]; columns?: 4 | 8; names?: boolean }) => (
  <Ground scheme={scheme}>
    <div className={`site-strip site-strip--${columns}`}>
      {tokens.map(([name, token]) => (
        <div key={token} className="site-block">
          <Swatch colours={[`var(${token})`]} shape="bars" label={`${name}, ${token}`} />
          {names && <span className="muted">{name}</span>}
        </div>
      ))}
    </div>
  </Ground>
);

/** Tokens as rows: the swatch, the name, the token, its day and its night value, each with its copy button. */
export function TokenTable({ rows }: { rows: [string, string, string?][] }) {
  return <Table head={['', 'Name', 'Token', 'Day', 'Night']} rows={rows.map(([name, token, note]) => {
    const day = tokenValue(token, 'light'), night = tokenValue(token, 'dark');
    return [<Swatch colours={[day, night]} shape="halves" label={`${name}: ${day} by day, ${night} by night`} />,
      note ? <span>{name}<br /><Muted>{note}</Muted></span> : name, <ValueRow v={`var(${token})`} />, <ValueRow v={day} />, <ValueRow v={night} />];
  })} />;
}
