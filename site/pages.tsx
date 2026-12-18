// Every page of the guidelines: the overview, shaped as a brand page (the files first, each with its download and its
// link), then the seven pages that hold the long form, each a list of numbered sections. Every word is here; app.tsx
// only routes between them.

import { useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { Status } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';
import { Card } from '@/components/ui/card';
import { Fact, Facts } from '@/components/ui/facts';
import { Hero } from '@/components/ui/hero';
import { Icon } from '@/components/ui/icon';
import { PageHeader, SectionHeader } from '@/components/ui/page-header';
import { Segmented } from '@/components/ui/segmented';
import { CornerSwatch, StrokeSwatch, Swatch, TypeSwatch } from '@/components/ui/swatch';
import { ThemeFrame } from '@/components/ui/theme-frame';
import {
  PROJECTS, FORMS, WORDMARKS, SIZES, HEIGHTS, svg, png, address, Img, Wordmark, Lockup, Ground, Pair, Grid, Fill, Stack,
  Row, Mono, Muted, Section, Table, Verdict, Rule, Example, Download, CopyLink, Code, Strip, TokenTable, tokenValue, ValueRow,
  type Scheme,
} from './parts';

type IconName = ComponentProps<typeof Icon>['name'];
const name = (p: string) => PROJECTS.find((x) => x.key === p)!.name;

// ---------------------------------------------------------------- pictures: the logo used well, and badly

/** The FinStats mark painted one flat colour (a token). */
function FlatMark({ token }: { token: string }) {
  const paths = ['M18.5 14.5 27.5 19.13V44.87L18.5 49.5Z', 'M34 22.48 42.5 26.85V37.15L34 41.52Z', 'M49 30.19 52.5 32 49 33.81Z'];
  return (
    <span className="site-flat" aria-hidden="true" style={{ color: `var(${token})` }}>
      <svg viewBox="12.7 12 40 40" width={56} height={56}>
        <g fill="currentColor" stroke="currentColor" strokeWidth={3} strokeLinejoin="round">{paths.map((d) => <path key={d} d={d} />)}</g>
      </svg>
    </span>
  );
}
/** The name beside the mark with one thing changed, as a page might get it wrong. */
function BadLockup({ change = {}, before = false }: { change?: CSSProperties; before?: boolean }) {
  const word = <span style={change}>FinStats</span>;
  const mark = <Img src={svg('finstats', 'mark-light')} size={22} />;
  return <span className="fui-top-bar__brand">{before ? <>{word}{mark}</> : <>{mark}{word}</>}</span>;
}
const Effect = ({ cls, children }: { cls: string; children: ReactNode }) => <span className={cls}>{children}</span>;

const PICTURES: Record<string, () => ReactNode> = {
  tile: () => <Ground scheme="light"><div className="site-readme"><Img src={svg('finui', 'logo')} size={56} /><strong>FinUI</strong></div></Ground>,
  grounds: () => <Pair light={<Img src={svg('finstats', 'mark-light')} size={48} />} dark={<Img src={svg('finstats', 'mark-dark')} size={48} />} />,
  inter: () => <Ground scheme="light"><Lockup p="finmotion" name="FinMotion" theme="light" /></Ground>,
  wordmark: () => <Ground scheme="light"><Wordmark p="finstats" theme="light" height={30} /></Ground>,
  space: () => <Ground scheme="light"><ThemeFrame className="site-space"><Img src={svg('finstats', 'logo')} size={48} /></ThemeFrame></Ground>,
  tokens: () => <Strip scheme="light" tokens={[['Ground', '--bg'], ['Ink', '--text'], ['Seal', '--accent'], ['Links', '--accent-hi']]} columns={4} names={false} />,
  wordmarkGrounds: () => <Pair light={<Wordmark p="finui" theme="light" height={24} />} dark={<Wordmark p="finui" theme="dark" height={24} />} />,
  svg: () => <Ground scheme="dark"><Row><Img src={svg('docs', 'logo')} size={64} /><Muted>SVG, any size</Muted></Row></Ground>,

  flat: () => <Ground scheme="light"><FlatMark token="--finstats-light-1" /></Ground>,
  accent: () => <Ground scheme="light"><FlatMark token="--accent" /></Ground>,
  hue: () => <Ground scheme="light"><Effect cls="site-shifted"><Img src={svg('finstats', 'mark-light')} size={56} /></Effect></Ground>,
  crossed: () => <Ground scheme="light"><Img src={svg('finstats', 'mark-dark')} size={56} /></Ground>,
  stretched: () => <Ground scheme="dark"><Effect cls="site-stretched"><Img src={svg('finui', 'mark-dark')} size={56} /></Effect></Ground>,
  tilted: () => <Ground scheme="dark"><Effect cls="site-tilted"><Img src={svg('finmotion', 'mark-dark')} size={56} /></Effect></Ground>,
  shadow: () => <Ground scheme="light"><Effect cls="site-shadowed"><Img src={svg('docs', 'logo')} size={56} /></Effect></Ground>,
  chrome: () => <Ground scheme="light"><span className="fui-top-bar__brand"><Img src={svg('finstats', 'logo')} size={22} />FinStats</span></Ground>,
  scaled: () => <Ground scheme="light"><Effect cls="site-pixel"><Img src={png('finstats', 'logo', 16)} size={56} /></Effect></Ground>,
  retyped: () => <Ground scheme="light"><BadLockup change={{ fontFamily: 'var(--mono)', fontWeight: 400 }} /></Ground>,
  nameHue: () => <Ground scheme="light"><BadLockup change={{ color: 'var(--finstats-light-1)' }} /></Ground>,
  spaced: () => <Ground scheme="light"><BadLockup change={{ letterSpacing: '.18em' }} /></Ground>,
  swapped: () => <Ground scheme="light"><BadLockup before /></Ground>,
  wordmarkCrossed: () => <Ground scheme="light"><Wordmark p="finstats" theme="dark" height={30} /></Ground>,
  boxed: () => <Ground scheme="light"><ThemeFrame className="site-boxed"><Img src={svg('finstats', 'mark-light')} size={40} /></ThemeFrame></Ground>,
  stacked: () => <Ground scheme="light"><span className="fui-top-bar__brand site-stacked"><Img src={svg('finstats', 'mark-light')} size={28} />FinStats</span></Ground>,
};

const DO: [string, string, string][] = [
  ['tile', 'Pick the form by where it sits', 'The rounded tile where the logo stands alone: a README, a favicon, an app icon. The bare mark inside a page.'],
  ['grounds', 'Pick the bare mark by the ground', 'mark-light on paper, mark-dark on Obsidian, swapped by CSS with the theme.'],
  ['inter', 'Set the name in Inter', 'In a page the name is text beside the bare mark, in Inter whatever font a FinUI preset gives the page.'],
  ['wordmark', 'Use the wordmark where text cannot go', 'A banner, a slide, a social image: the wordmark file, drawn once.'],
  ['space', 'Keep the clear space', 'A quarter of the tile’s width on every side, a quarter of the wordmark’s height.'],
  ['tokens', 'Draw every colour from a token', 'Every interface colour is one of FinUI’s tokens, light-dark(day, night).'],
  ['wordmarkGrounds', 'Pick the wordmark by the ground', 'wordmark-light on paper, wordmark-dark on Obsidian, like the bare marks.'],
  ['svg', 'Use the SVG wherever it is accepted', 'It is exact at every size. A PNG is for where an SVG cannot go.'],
];
const DONT: Record<string, [string, string]> = {
  flat: ['Fill it flat', 'The logo is always its gradient.'],
  accent: ['Paint it the accent', 'By day the accent is the vermilion seal; FinStats’ logo stays violet.'],
  hue: ['Give it another hue', 'Least of all another project’s. Each project owns its hue.'],
  crossed: ['Cross the grounds', 'The dark-ground mark on paper fades; the light one on Obsidian sinks.'],
  stretched: ['Stretch or squash it', 'It keeps its proportions at every size.'],
  tilted: ['Turn it', 'The triangle points right, the way play does.'],
  shadow: ['Add a shadow, an outline or a glow', 'No effect of any kind.'],
  chrome: ['Use the tile in a page’s chrome', 'A sidebar, a top bar and a header wear the bare mark.'],
  boxed: ['Box the bare mark', 'The rounded tile is the only box it has. No frame, badge or circle of its own.'],
  scaled: ['Scale a small PNG up', 'Use the SVG, or the PNG rendered at the size you need.'],
  retyped: ['Retype the name in another font', 'Beside the mark the name is Inter; as a picture it is the wordmark file.'],
  nameHue: ['Colour the name in the logo’s hue', 'The name is the ink of its ground.'],
  spaced: ['Space the letters out', 'The wordmark’s tracking is -0.03 em, set once.'],
  swapped: ['Put the name first', 'The mark comes before the name, always.'],
  stacked: ['Stack the name under the mark', 'The name sits beside the mark on one line, never below it.'],
  wordmarkCrossed: ['Cross the wordmark’s grounds', 'Its light ink vanishes on paper; use wordmark-light there.'],
};
const LOGO_DONTS = ['flat', 'accent', 'hue', 'crossed', 'stretched', 'tilted', 'shadow', 'chrome'];
const WORDMARK_DONTS = ['retyped', 'nameHue', 'spaced', 'swapped', 'stacked', 'wordmarkCrossed'];
const OVERVIEW_DONTS = ['flat', 'accent', 'hue', 'crossed', 'stretched', 'tilted', 'retyped', 'chrome'];

/** A picture of the rule, its verdict and its words. */
const Shot = ({ picture, ok, title, text }: { picture: string; ok: boolean; title: string; text: string }) => (
  <Card>
    <Stack>
      {PICTURES[picture]!()}
      <span className="site-titled"><Verdict ok={ok} /><strong>{title}</strong></span>
      <p className="muted">{text}</p>
    </Stack>
  </Card>
);
const donts = (keys: string[]) => keys.map((k) => <Shot key={k} picture={k} ok={false} title={DONT[k]![0]} text={DONT[k]![1]} />);
const dos = () => DO.map(([k, t, x]) => <Shot key={k} picture={k} ok title={t} text={x} />);

// ---------------------------------------------------------------- what more than one page says

const WHICH: ReactNode[][] = [
  ['The logo on a README, a favicon or an app icon', <Mono>{'<project>-logo.svg'}</Mono>, 'The rounded tile: it stands alone, so it brings its own ground.'],
  ['The logo inside a page in the light theme', <Mono>{'<project>-mark-light.svg'}</Mono>, 'The bare mark with the deeper stops, so it holds on paper.'],
  ['The logo inside a page in the dark theme', <Mono>{'<project>-mark-dark.svg'}</Mono>, 'The bare mark with the brighter stops. A page carries both and shows one.'],
  ['The name in a page', 'Inter, set as text', 'Beside the bare mark, as FinUI’s top bar sets it.'],
  ['The name as a picture: a banner, a slide, a social image', <Mono>{'<project>-wordmark-light.svg, -dark.svg'}</Mono>, 'The mark and the name, drawn once from Inter. Never retyped.'],
  ['The logo where an SVG is not accepted', <Mono>{'assets/png/<name>-<size>.png'}</Mono>, 'Rendered from the SVG: squares at 16 to 1024 px, wordmarks 32 to 512 px tall.'],
  ['An Apple touch icon, a web app’s icons', <Mono>{'<project>-logo-180.png, -192.png, -512.png'}</Mono>, 'The tile at the sizes they ask for.'],
  ['An interface colour', <Mono>FinUI tokens.css</Mono>, 'Every colour of a page is a FinUI token; the logos’ hues are in tokens/brand.css.'],
];

const STATUS: [string, 'done' | 'open', string][] = [
  ['The five logos', 'done', 'In each README, favicon and page: FinStats’ sidebar, sign-in and profile, FinUI’s and FinMotion’s top bars, the docs’ header, the QA repository’s README.'],
  ['The five wordmarks', 'done', 'The mark and the name in Inter 750, drawn as outlines, for light and dark grounds.'],
  ['PNGs', 'done', 'Every form rendered from its SVG and checked against it.'],
  ['Interface colour and type', 'done', 'FinUI’s tokens and its two bundled fonts.'],
  ['Clear space and smallest size', 'open', 'Proposed here, not yet confirmed by the owner.'],
  ['The wordmark’s weight', 'open', 'Inter 750, as FinUI’s top bar sets the brand; FinStats’ own sidebar sets the name at 650.'],
  ['A favicon.ico for FinUI, FinMotion and the docs', 'open', 'Only FinStats ships one; the others use the SVG.'],
];
const StatusBadge = ({ st }: { st: 'done' | 'open' }) => (st === 'done'
  ? <Status tone="good" icon="check">Done</Status>
  : <Status tone="warning" icon="clock">Open</Status>);

const DAY_NIGHT: [string, string][] = [['Ground', '--bg'], ['Card', '--bg-2'], ['Sunken', '--bg-sunken'], ['Hairline', '--border'], ['Ink', '--text'], ['Soft', '--text-muted'],
  ['Seal', '--accent'], ['Links', '--accent-hi'], ['Good', '--good'], ['Warning', '--warning'], ['Serious', '--serious'], ['Critical', '--critical'],
  ['Films', '--series-1'], ['Episodes', '--series-2'], ['Music', '--series-3'], ['Other', '--series-4']];

const Sized = ({ p, n }: { p: string; n: number }) => <span className="site-size"><Img src={svg(p, 'logo')} size={n} /><Muted>{`${n}`}</Muted></span>;
const Chevron = () => <Icon name="chevronRight" size={13} />;

/** Clear space and the smallest size, side by side, each a picture with its rule. */
const RoomCards = () => (
  <Grid n={3}>
    <Card title="Around the tile" sub="A quarter of its width, clear on every side">
      <Ground scheme="light"><ThemeFrame className="site-space"><Img src={svg('finstats', 'logo')} size={64} /></ThemeFrame></Ground>
    </Card>
    <Card title="Around the wordmark" sub="A quarter of its height, clear on every side">
      <Ground scheme="dark"><ThemeFrame className="site-space site-space--wordmark"><Wordmark p="finstats" theme="dark" height={32} /></ThemeFrame></Ground>
    </Card>
    <Card title="The smallest size" sub="16 px, a favicon; the SVG wherever it is accepted">
      <Ground scheme="light"><Row>{[16, 24, 32, 48, 64].map((n) => <Sized key={n} p="finstats" n={n} />)}</Row></Ground>
    </Card>
  </Grid>
);

function HueCell({ p, g }: { p: string; g: string }) {
  const a = tokenValue(`--${p}-${g}-0`, 'light'), b = tokenValue(`--${p}-${g}-1`, 'light');
  return <span className="site-row"><Swatch colours={[a, b]} label={`${name(p)}, ${g}: ${a} to ${b}`} /><ValueRow v={a} /><ValueRow v={b} /></span>;
}
const HueTable = () => <Table head={['', 'Logo', 'Dark ground', 'Light ground', 'Tile']}
  rows={PROJECTS.map((p) => [<Img src={svg(p.key, 'logo')} size={32} />, <span>{p.name}<br /><Muted>{p.hue}</Muted></span>,
    <HueCell p={p.key} g="dark" />, <HueCell p={p.key} g="light" />, <HueCell p={p.key} g="tile" />])} />;

const Wordmarks = ({ theme }: { theme: Scheme }) =>
  <Ground scheme={theme}><Stack>{PROJECTS.map((p) => <Wordmark key={p.key} p={p.key} theme={theme} height={30} alt={p.name} />)}</Stack></Ground>;
const PngLinks = ({ p, form, sizes, unit = '' }: { p: string; form: string; sizes: number[]; unit?: string }) => (
  <span className="site-sizes">{sizes.map((n) => <a key={n} href={png(p, form, n)} download="" className="mono">{`${n}${unit}`}</a>)}</span>
);

const FilesOf = ({ p }: { p: string }) => <Table head={['Form', 'SVG', 'PNG']} rows={[
  ...FORMS.map((f) => [<span>{f.name}<br /><Muted>{svg(p, f.key)}</Muted></span>, <Row><Download path={svg(p, f.key)} label="SVG" /><CopyLink path={svg(p, f.key)} /></Row>, <PngLinks p={p} form={f.key} sizes={SIZES} />]),
  ...WORDMARKS.map((f) => [<span>{f.name}<br /><Muted>{svg(p, f.key)}</Muted></span>, <Row><Download path={svg(p, f.key)} label="SVG" /><CopyLink path={svg(p, f.key)} /></Row>, <PngLinks p={p} form={f.key} sizes={HEIGHTS} unit=" tall" />]),
]} />;
const EveryFile = () => <Stack>{PROJECTS.map((p) => <Stack key={p.key}><SectionHeader title={p.name} /><FilesOf p={p.key} /></Stack>)}</Stack>;

// ---------------------------------------------------------------- the overview

function Showcase() {
  const [at, setAt] = useState('finstats');
  return (
    <Card>
      <Stack>
        <div>
          <Stack>
            <Pair light={<Img src={svg(at, 'logo')} size={96} alt={`The ${name(at)} logo on paper`} />} dark={<Img src={svg(at, 'logo')} size={96} alt={`The ${name(at)} logo on Obsidian`} />} />
            <Pair light={<Wordmark p={at} theme="light" height={30} alt={`The ${name(at)} wordmark on paper`} />} dark={<Wordmark p={at} theme="dark" height={30} alt={`The ${name(at)} wordmark on Obsidian`} />} />
          </Stack>
        </div>
        <Row>
          <Muted>Logo of</Muted>
          <Segmented label="Logo of" size="sm" value={at} options={PROJECTS.map((p) => ({ value: p.key, label: p.short || p.name }))} onChange={setAt} />
        </Row>
      </Stack>
    </Card>
  );
}

export function Overview() {
  return (
    <div className="site-page">
      <Hero
        className="site-hero"
        title="FinStats Branding"
        lede="How the logos, wordmarks, names, colours and type of FinStats, FinUI, FinMotion, the docs and the QA suites are used, and where to get them. Every rule here comes with the file that follows it."
        actions={<><Button variant="primary" href="#/logos">Start with the logos</Button><Button href="#/rules">Read the rules</Button></>}
        aside={<Showcase />}
      />
      <Section id="home-logos" n="01" title="The logos" sub="One play triangle, drawn five ways, each in its own hue and always as a gradient.">
        <Fill>{PROJECTS.map((p) => (
          <Card key={p.key} title={p.name} sub={p.what} actions={<><Download path={svg(p.key, 'logo')} label="SVG" /><CopyLink path={svg(p.key, 'logo')} /></>}>
            <Stack>
              <Pair light={<Img src={svg(p.key, 'mark-light')} size={56} alt={`${p.name} on paper`} />} dark={<Img src={svg(p.key, 'mark-dark')} size={56} alt={`${p.name} on Obsidian`} />} />
              <p className="muted">{p.glyph}</p>
            </Stack>
          </Card>
        ))}</Fill>
      </Section>
      <Section id="home-wordmark" n="02" title="The wordmark" sub="The mark and the name in Inter, drawn once, for where the name cannot be set as text.">
        <Grid n={2}>
          <Card title="For light grounds" sub="<project>-wordmark-light.svg" actions={<Button size="sm" variant="ghost" href="#/files/every">Every file<Chevron /></Button>}><Wordmarks theme="light" /></Card>
          <Card title="For dark grounds" sub="<project>-wordmark-dark.svg" actions={<Button size="sm" variant="ghost" href="#/wordmark">The wordmark<Chevron /></Button>}><Wordmarks theme="dark" /></Card>
        </Grid>
      </Section>
      <Section id="home-space" n="03" title="Clear space and size"><RoomCards /></Section>
      <Section id="home-colour" n="04" title="Colour" sub="Washi paper by day, Obsidian by night, a vermilion seal; every colour a FinUI token.">
        <Grid n={2}><Strip scheme="light" tokens={DAY_NIGHT} /><Strip scheme="dark" tokens={DAY_NIGHT} /></Grid>
        <TokenTable rows={[['Ground', '--bg', 'The page'], ['Ink', '--text', 'Body text'], ['Seal', '--accent', 'Shu by day, violet by night'], ['Links', '--accent-hi', 'Links and the open page']]} />
        <Button size="sm" variant="ghost" href="#/colour">Every token and each logo’s hue<Chevron /></Button>
      </Section>
      <Section id="home-icons" n="05" title="Icons" sub="The rounded tile at every size a browser, a phone or a store asks for.">
        <Pair light={<Row>{[16, 32, 48, 64, 128].map((n) => <Img key={n} src={svg('finstats', 'logo')} size={n} />)}</Row>}
          dark={<Row>{[16, 32, 48, 64, 128].map((n) => <Img key={n} src={svg('finui', 'logo')} size={n} />)}</Row>} />
      </Section>
      <Section id="home-rules" n="06" title="Do and don’t" sub="What the logo and the wordmark are never made to do.">
        <Grid n={4}>{donts(OVERVIEW_DONTS)}</Grid>
        <Button size="sm" variant="ghost" href="#/rules">Every do and don’t<Chevron /></Button>
      </Section>
      <Section id="home-which" n="07" title="Which file do I use?"><Table head={['For', 'The file', 'Why']} rows={WHICH} /></Section>
      <Section id="home-pages" n="08" title="The guidelines" sub="Seven pages with the long form.">
        <Fill>{PAGES.map((p) => <Card key={p.key} href={`#/${p.key}`} title={<><Mono>{p.n}</Mono> {p.label}</>} sub={p.blurb} />)}</Fill>
      </Section>
      <Section id="home-status" n="09" title="Status">
        <Table head={['What', 'State', '']} rows={STATUS.map(([w, st, n]) => [w, <StatusBadge st={st} />, n])} />
      </Section>
    </div>
  );
}

// ---------------------------------------------------------------- the pages

/** A part of a page: its key, its name in the list, its icon there, the line under its title, and what it holds. */
export type PageSection = [key: string, label: string, icon: IconName, sub: string | null, draw: () => ReactNode];
export interface Page { key: string; n: string; label: string; icon: IconName; statement: string; lede: string; blurb: string; sections: PageSection[] }

export const PAGES: Page[] = [
  {
    key: 'logos', n: '01', label: 'Logos', icon: 'image',
    statement: 'One play triangle, drawn five ways.',
    lede: 'Each project draws FinStats’ play triangle its own way, in its own hue, always as a gradient. Three files each: the rounded tile, and the bare mark for light and for dark grounds.',
    blurb: 'Three forms, the grid they are drawn on, every ground, room and size, and what never to do.',
    sections: [
      ['forms', 'Forms', 'layers', 'The bare mark inside a page, the rounded tile where the logo stands alone. In the owner’s words: tile none on pages and in a sidebar, the rounded tile on a GitHub README and the like.', () => (
        <Grid n={3}>
          <Card title="On the rounded tile" sub="logo.svg"><Stack><Pair light={<Img src={svg('finstats', 'logo')} size={64} />} dark={<Img src={svg('finstats', 'logo')} size={64} />} /><p>Where the logo stands alone: a README (88 px, centred above the title), a favicon, an app icon. The tile is the project’s own dark gradient, the same in both themes.</p></Stack></Card>
          <Card title="Bare" sub="mark-light.svg and mark-dark.svg"><Stack><Pair light={<Img src={svg('finstats', 'mark-light')} size={56} />} dark={<Img src={svg('finstats', 'mark-dark')} size={56} />} /><p>Inside a page: a sidebar, a top bar, a sign-in, a footer, the docs’ header. The light ground gets the deeper stops so the mark holds on paper.</p></Stack></Card>
          <Card title="One file per theme" sub="Swapped by CSS"><Stack><Pair light={<Img src={svg('finui', 'mark-light')} size={40} />} dark={<Img src={svg('finui', 'mark-dark')} size={40} />} /><p>A page carries both bare marks and shows the one that fits its theme with display. Never a filter or a mark recoloured in place: the colours live in the files.</p></Stack></Card>
        </Grid>
      )],
      ['construction', 'Construction', 'grid', 'Every logo is drawn on the same grid with the same gradient.', () => (
        <Card>
          <Facts>
            <Fact label="Grid">64 units. The tile is the full 64 with corners of 15.</Fact>
            <Fact label="Bare mark"><span>Cropped to the 40 units around the glyph, <Mono>viewBox="12.7 12 40 40"</Mono>, so it sits square beside a name.</span></Fact>
            <Fact label="Gradient">Two stops of the project’s hue, from the top left (17, 13) to the bottom right (54, 51). Never a flat fill.</Fact>
            <Fact label="Tile">A darker gradient of the same hue, corner to corner. The mark on it uses the dark-ground stops.</Fact>
            <Fact label="Title"><span>Every SVG has <Mono>role="img"</Mono>, <Mono>aria-label</Mono> and a <Mono>{'<title>'}</Mono>. Beside a written name it is decoration: <Mono>alt=""</Mono>.</span></Fact>
            <Fact label="Glyphs">FinStats the sliced play, FinUI blocks, FinMotion onion skin, the docs lines of a page, the QA suites hazard tape. A new project gets its own from the owner’s mockups.</Fact>
          </Facts>
        </Card>
      )],
      ['grounds', 'On each ground', 'sun', 'Every project, every form, on washi paper and on Obsidian.', () => (
        <Fill>{PROJECTS.map((p) => (
          <Card key={p.key} title={p.name} sub={p.glyph}>
            <Stack>
              <Pair light={<Img src={svg(p.key, 'logo')} size={64} />} dark={<Img src={svg(p.key, 'logo')} size={64} />} />
              <Pair light={<Img src={svg(p.key, 'mark-light')} size={48} />} dark={<Img src={svg(p.key, 'mark-dark')} size={48} />} />
            </Stack>
          </Card>
        ))}</Fill>
      )],
      ['room', 'Room and size', 'move', 'A quarter of the tile’s width clear on every side; 16 px at the smallest.', () => (
        <Stack>
          <RoomCards />
          <Callout tone="info" title="Proposed here">The clear space and the smallest size are rules these guidelines add. They wait on the owner’s word.</Callout>
        </Stack>
      )],
      ['never', 'Never', 'ban', 'What the logo is never made to do.', () => <Grid n={4}>{donts(LOGO_DONTS)}</Grid>],
      ['files', 'Files', 'download', 'Every form of every project, as SVG and at every PNG size.', () => <EveryFile />],
    ],
  },
  {
    key: 'wordmark', n: '02', label: 'Wordmark', icon: 'type',
    statement: 'The name, set once.',
    lede: 'Each project’s mark and its name in Inter, drawn as outlines so it needs no font. In a page the name is text beside the bare mark; the wordmark is for where text cannot go. And every name is written one way.',
    blurb: 'The wordmark, how it is drawn, its room, what never to do, the name as text and how each name is written.',
    sections: [
      ['wordmark', 'The wordmark', 'image', 'For a banner, a slide, a social image, a page that is a picture.', () => (
        <Grid n={2}>
          <Card title="For light grounds" sub="<project>-wordmark-light.svg"><Wordmarks theme="light" /></Card>
          <Card title="For dark grounds" sub="<project>-wordmark-dark.svg"><Wordmarks theme="dark" /></Card>
        </Grid>
      )],
      ['construction', 'Construction', 'grid', 'Set exactly as FinUI’s top bar sets the brand, so the picture and the page agree.', () => (
        <Grid n={2}>
          <Card>
            <Facts>
              <Fact label="Mark">The bare mark for the ground, at the wordmark’s full height.</Fact>
              <Fact label="Name">Inter at weight 750, 19/22 of the mark’s height, tracking -0.03 em.</Fact>
              <Fact label="Gap">8/22 of the mark’s height, mark before name.</Fact>
              <Fact label="Line">The name’s line box centred on the mark, as CSS centres it.</Fact>
              <Fact label="Ink"><span>FinUI’s <Mono>--text-strong</Mono> for the ground: <Mono>#24211c</Mono> by day, <Mono>#ececec</Mono> by night.</span></Fact>
              <Fact label="Drawn by"><span><Mono>tools/make-wordmarks.py</Mono>, from Inter’s own outlines with its kerning.</span></Fact>
            </Facts>
          </Card>
          <Card>
            <Stack>
              <Ground scheme="light"><Wordmark p="finui" theme="light" height={64} alt="FinUI" /></Ground>
              <Ground scheme="dark"><Wordmark p="finmotion" theme="dark" height={64} alt="FinMotion" /></Ground>
              <p className="muted">At 64 px tall: the mark 64, the gap 23, the name 55. Rendered 32 to 512 px tall; the SVG at any size.</p>
            </Stack>
          </Card>
        </Grid>
      )],
      ['room', 'Clear space', 'move', 'A quarter of the wordmark’s height on every side.', () => (
        <Stack>
          <RoomCards />
          <Callout tone="info" title="Proposed here">Like the logo’s, the wordmark’s clear space is new in these guidelines and waits on the owner’s word.</Callout>
        </Stack>
      )],
      ['never', 'Never', 'ban', 'What the wordmark and the name beside a mark are never made to do.', () => <Grid n={3}>{donts(WORDMARK_DONTS)}</Grid>],
      ['text', 'The name as text', 'alignLeft', 'Inside a page the name is text: the bare mark, then the name in Inter.', () => (
        <Grid n={2}>
          <Pair light={<Stack>{PROJECTS.map((p) => <Lockup key={p.key} p={p.key} name={p.name} theme="light" />)}</Stack>}
            dark={<Stack>{PROJECTS.map((p) => <Lockup key={p.key} p={p.key} name={p.name} theme="dark" />)}</Stack>} />
          <Table head={['Where', 'Mark', 'Name']} rows={[
            ['A site’s top bar', '22 px', 'Inter 750 at 19 px'],
            ['FinStats’ sidebar', '24 px', 'Inter 650 at 15 px, 9 px apart'],
            ['FinStats’ sign-in', '34 px', 'Inter 650 at 18 px'],
          ]} />
        </Grid>
      )],
      ['names', 'How each name is written', 'pencil', 'In prose, the interface, messages, notification senders and page titles.', () => <Table head={['Write', 'Lowercase only as an identifier', 'Never']} rows={[
        ['FinStats', <span><Mono>finstats</Mono>: the repository, organisation and domain, the image, the crate and binary, <Mono>finstats.db</Mono>, <Mono>FINSTATS_*</Mono>, storage keys</span>, 'Finstats, Fin Stats, FINSTATS in a sentence'],
        ['FinUI', <span><Mono>finui</Mono>: paths and the registry’s name; its classes start <Mono>fui-</Mono></span>, 'FinUi, Fin UI, finUI'],
        ['FinMotion', <span><Mono>finmotion</Mono>: paths; its classes start <Mono>fm-</Mono></span>, 'Finmotion, Fin Motion, FinUI Motion'],
        ['FinStats docs', <span><Mono>docs</Mono>: the repository</span>, 'FinDocs, the FinStats wiki'],
        ['FinUI create', <span><Mono>create/</Mono>: FinUI’s customiser</span>, 'FinUI Create, the FinUI builder'],
      ]} />],
      ['together', 'All of them at once', 'together', null, () => (
        <Grid n={3}>
          <Card title="To a person" sub="Name them: FinStats, FinUI, FinMotion and the docs." />
          <Card title="Among the people who work on them" sub="fin* is shorthand for the repositories." />
          <Card title="In a description meant to stay put" sub="What a project is and does, and one technical fact. Never a count of its components, icons or springs." />
        </Grid>
      )],
      ['files', 'Files', 'download', null, () => <Table head={['Wordmark', 'For light grounds', 'For dark grounds']} rows={PROJECTS.map((p) => [p.name,
        <Row><Download path={svg(p.key, 'wordmark-light')} label="SVG" /><CopyLink path={svg(p.key, 'wordmark-light')} /><PngLinks p={p.key} form="wordmark-light" sizes={HEIGHTS} /></Row>,
        <Row><Download path={svg(p.key, 'wordmark-dark')} label="SVG" /><CopyLink path={svg(p.key, 'wordmark-dark')} /><PngLinks p={p.key} form="wordmark-dark" sizes={HEIGHTS} /></Row>])} />],
    ],
  },
  {
    key: 'icons', n: '03', label: 'Icons', icon: 'grid',
    statement: 'The tile, at every size something asks for.',
    lede: 'A favicon, a phone’s home screen, a web app, a README: each gets the rounded tile, as SVG where it is accepted and as a PNG of the right size where it is not.',
    blurb: 'Which size goes where, the favicon lines each repository uses, and the README.',
    sections: [
      ['sizes', 'Sizes', 'maximize', null, () => (
        <Grid n={2}>
          <Card>
            <Stack>
              <Ground scheme="light"><Row>{[16, 32, 48, 64, 128].map((n) => <Sized key={n} p="finmotion" n={n} />)}</Row></Ground>
              <Ground scheme="dark"><Row>{[16, 32, 48, 64, 128].map((n) => <Sized key={n} p="docs" n={n} />)}</Row></Ground>
            </Stack>
          </Card>
          <Table head={['Size', 'For']} rows={[
            ['16, 32, 48', 'A favicon: a tab, a bookmark, a taskbar'],
            ['64, 128', 'A link preview, a list of apps'],
            ['180', 'An Apple touch icon'],
            ['192, 512', 'A web app manifest'],
            ['256, 1024', 'A store, a social preview, print'],
          ]} />
        </Grid>
      )],
      ['favicons', 'Favicons and the README', 'globe', 'The SVG tile first; FinStats adds a .ico and a touch icon. Every README opens with the tile at 88 px, centred above the name.', () => (
        <Grid n={2}>
          <Code label="Favicon lines" panes={[
            ['finstats', 'FinStats', '<link rel="icon" href="/favicon.ico" sizes="any">\n<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">'],
            ['finui', 'FinUI', '<link rel="icon" href="logo.svg" type="image/svg+xml">'],
            ['finmotion', 'FinMotion', '<link rel="icon" href="site/logo.svg" type="image/svg+xml">'],
            ['docs', 'Docs', 'theme:\n  favicon: assets/logo.svg   # mkdocs.yml'],
          ]} />
          <Card title="README.md" sub={'<p align="center"><img src="logo.svg" width="88" height="88" alt=""></p>'}>
            <Ground scheme="light"><div className="site-readme"><Img src={svg('finui', 'logo')} size={88} /><strong>FinUI</strong></div></Ground>
          </Card>
        </Grid>
      )],
    ],
  },
  {
    key: 'colour', n: '04', label: 'Colour', icon: 'palette',
    statement: 'Washi paper by day, Obsidian by night, one vermilion seal.',
    lede: 'The logos’ hues belong to the logos. Everything a page draws is FinUI’s: a cream ground, ink text and a vermilion seal by day, Obsidian by night. Every value here is read from FinUI’s tokens.css as the page loads.',
    blurb: 'Each logo’s hue, and FinUI’s palette: surfaces, ink, the seal, meaning and the kinds of media.',
    sections: [
      ['palette', 'The palette', 'palette', 'The same tokens by day and by night.', () => <Grid n={2}><Strip scheme="light" tokens={DAY_NIGHT} /><Strip scheme="dark" tokens={DAY_NIGHT} /></Grid>],
      ['hues', 'The logos’ hues', 'sparkle', 'Two stops for a dark ground, two for a light one, two for the tile. In tokens/brand.css.', () => <HueTable />],
      ['surfaces', 'Surfaces', 'layers', null, () => <TokenTable rows={[['Ground', '--bg', 'The page'], ['Card', '--bg-2', 'A card or panel'], ['Lifted', '--bg-lift', 'A tooltip'], ['Sunken', '--bg-sunken', 'A sidebar, a status bar'], ['Hairline', '--border', 'An edge'], ['Hairline, strong', '--border-strong', 'An edge under the pointer']]} />],
      ['ink', 'Ink', 'type', 'Body text holds 7:1 on every ground, secondary 4.5:1, faint 3.5:1.', () => <TokenTable rows={[['Ink', '--text', 'Body text'], ['Ink, soft', '--text-muted', 'Secondary text'], ['Ink, faint', '--text-faint', 'Labels'], ['Strong', '--text-strong', 'Titles, the wordmark’s name']]} />],
      ['accent', 'The seal', 'flag', 'Shu by day, violet by night. Never the logo.', () => <TokenTable rows={[['Accent', '--accent', 'A primary button'], ['Links', '--accent-hi', 'Links, the open page, focus'], ['Accent wash', '--accent-wash', 'The open item’s ground'], ['Selection', '--selection', 'Selected text']]} />],
      ['meaning', 'Meaning', 'info', 'Each tone says one thing, and always beside an icon or a word.', () => <TokenTable rows={[['Good: matcha', '--good'], ['Warning: brass', '--warning'], ['Serious: kuri', '--serious'], ['Critical', '--critical']]} />],
      ['media', 'Kinds of media', 'film', 'A film is murasaki on every chart, wherever it places: colour follows the thing, never its rank.', () => <TokenTable rows={[['Films: murasaki', '--series-1'], ['Episodes: nando', '--series-2'], ['Music: shu', '--series-3'], ['Other: ai', '--series-4']]} />],
      ['rules', 'Rules', 'listChecks', null, () => (
        <Grid n={2}>
          <Rule ok title="Every colour is a token" text="Every token is light-dark(day, night). A colour written anywhere else is right in one theme and wrong in the other; FinStats’ QA and FinUI’s and FinMotion’s checkers refuse it." />
          <Rule ok title="Text holds its contrast" text="By day the accents are deeper on purpose: hues that glow on black fail on cream. Links in the accent hold 4.5:1." />
          <Rule ok={false} title="Use a logo’s hue in an interface" text="A hue appears outside its logo only where the project is named, like FinStats’ README badges in #8a5cf5." />
          <Rule ok title="Let the device decide" text="With nothing chosen the device’s theme is used. A choice is made in the browser and kept there." />
        </Grid>
      )],
    ],
  },
  {
    key: 'type', n: '05', label: 'Type', icon: 'alignLeft',
    statement: 'Inter for words, JetBrains Mono for code.',
    lede: 'Both under the SIL Open Font License and bundled with every app and site beside their licences, so a page asks no other host for a font. Corners, icons and motion close the page.',
    blurb: 'The two families, the levels FinUI sets, corners, icons and FinMotion’s springs.',
    sections: [
      ['families', 'Families', 'type', null, () => (
        <Grid n={2}>
          <Card title="Inter Variable" sub="Text, headings, the interface, the name beside every mark and the wordmark" actions={<TypeSwatch family="var(--sans)" />}>
            <Facts><Fact label="Token" mono>--sans</Fact><Fact label="Weights">400 body, 600 headings, 700 titles, 650 and 750 the name</Fact></Facts>
          </Card>
          <Card title="JetBrains Mono Variable" sub="Code, commands, paths, tokens and values a person might copy" actions={<TypeSwatch family="var(--mono)" />}>
            <Facts><Fact label="Token" mono>--mono</Fact><Fact label="Example" mono>ghcr.io/finstats/finstats</Fact></Facts>
          </Card>
        </Grid>
      )],
      ['levels', 'Levels', 'listOrdered', 'As FinUI sets them: the components draw the type, a page never sizes its own.', () => (
        <Grid n={2}>{(['light', 'dark'] as const).map((scheme) => (
          <Ground key={scheme} scheme={scheme}>
            <Stack>
              <PageHeader title="Library health" sub="A page’s title and the line under it" />
              <SectionHeader title="Most watched this week" sub="A part of the page" />
              <p>Two people are watching. One stream transcodes because the client cannot play HEVC.</p>
              <p className="muted">Last synced four minutes ago · Europe/London</p>
              <Mono>FINSTATS_JELLYFIN_URL=http://192.168.1.10:8096</Mono>
            </Stack>
          </Ground>
        ))}</Grid>
      )],
      ['shape', 'Corners and icons', 'crop', 'Every corner is a token, so a FinUI preset can change them all; the logo’s tile keeps its own, 15 on 64. Icons are lines with round ends.', () => (
        <Grid n={2}>
          <Table head={['', 'Token', 'For']} rows={[
            [<CornerSwatch radius="var(--radius-sm)" />, <Mono>--radius-sm</Mono>, 'An option, an icon button'],
            [<CornerSwatch radius="var(--radius-control)" />, <Mono>--radius-control</Mono>, 'A button, a field, a poster'],
            [<CornerSwatch radius="var(--radius)" />, <Mono>--radius</Mono>, 'A card, a panel'],
            [<CornerSwatch radius="var(--radius-lg)" />, <Mono>--radius-lg</Mono>, 'A dialog'],
            [<CornerSwatch radius="var(--radius-pill)" />, <Mono>--radius-pill</Mono>, 'Chips, badges, toggles'],
          ]} />
          <Card title="Lines with round ends" sub="Drawn at --icon-stroke, 1.75, with round caps and joins. An icon inside something pressable moves once on hover; an icon among words stays still. A busy refresh keeps turning instead of showing a spinner." actions={<StrokeSwatch width="var(--icon-stroke)" />}>
            <Row>{(['play', 'chart', 'users', 'library', 'film', 'music', 'settings', 'search', 'calendar', 'bell', 'download', 'refresh'] as const).map((n) => <Icon key={n} name={n} size={20} />)}</Row>
          </Card>
        </Grid>
      )],
      ['motion', 'Motion', 'activity', 'Motion is FinMotion’s, on top of FinUI.', () => (
        <Grid n={3}>
          <Card title="Four springs" sub="Settle, snap, drift and glide time everything. Nothing is timed by hand." />
          <Card title="The person first" sub="What a person did moves at once; what arrives on its own is opt-in." />
          <Card title="Reduced motion stills it" sub="Above anything a page asks for." />
        </Grid>
      )],
    ],
  },
  {
    key: 'files', n: '06', label: 'Files', icon: 'download',
    statement: 'One asset, one name, every format.',
    lede: 'Every file lives at assets/<format>/<name>.<format>. The SVGs are the masters; the PNGs are rendered from them and never edited.',
    blurb: 'Formats, names and sizes, linking, and every file with a link per size.',
    sections: [
      ['formats', 'Formats and names', 'file', 'SVG for the web and print; PNG where an SVG is not accepted.', () => (
        <Grid n={2}>
          <Table head={['Format', 'Use for']} rows={[
            ['SVG', 'Websites, READMEs, favicons, print, any size. The master of every logo and wordmark; transparent, the tile brings its own ground.'],
            ['PNG', 'Anywhere an SVG is not accepted. Rendered with resvg by tools/render-png.sh, checked with --check.'],
          ]} />
          <Table head={['Part', 'Values']} rows={[
            ['Project', <Mono>finstats, finui, finmotion, docs, qa</Mono>],
            ['Form', <Mono>logo, mark-light, mark-dark, wordmark-light, wordmark-dark</Mono>],
            ['SVG', <Mono>{'assets/svg/<project>-<form>.svg'}</Mono>],
            ['PNG', <Mono>{'assets/png/<project>-<form>-<size>.png'}</Mono>],
            ['Sizes', <span><Mono>{SIZES.join(', ')}</Mono><br /><Muted>wordmarks by height: </Muted><Mono>{HEIGHTS.join(', ')}</Mono></span>],
          ]} />
        </Grid>
      )],
      ['linking', 'Linking', 'link', 'Wherever this page is served, every file is linkable; the copy buttons give the exact address.', () => <Code label="Linking to a file" panes={[
        ['url', 'The address', address('assets/svg/finstats-logo.svg')],
        ['html', 'In a page', `<img src="${address('assets/svg/finstats-mark-light.svg')}" width="24" height="24" alt="">`],
        ['md', 'On a README', `<p align="center"><img src="${address('assets/svg/finstats-logo.svg')}" width="88" height="88" alt=""></p>`],
      ]} />],
      ['every', 'Every file', 'folder', null, () => <EveryFile />],
    ],
  },
  {
    key: 'rules', n: '07', label: 'Rules', icon: 'listChecks',
    statement: 'The short version.',
    lede: 'Every rule of the other pages in one place, each with a picture of it; the words every fin* project writes in; and what each repository keeps.',
    blurb: 'Do and don’t with a picture each, the words, and what each repository keeps of the brand.',
    sections: [
      ['do', 'Do', 'check', null, () => <Grid n={4}>{dos()}</Grid>],
      ['dont', 'Don’t', 'x', null, () => <Grid n={4}>{donts(Object.keys(DONT))}</Grid>],
      ['words', 'Words', 'message', 'Plain, concrete and short. British spelling: colour, licence, organisation, behaviour. Headings in sentence case.', () => (
        <Grid n={3}>
          <Card title="No em-dash, anywhere" sub="Not in code, comments, the interface, docs, changelogs or commit messages. Rewrite the sentence: a full stop, a colon, a semicolon, commas, parentheses or a joining word. Another dash in its place is not a rewrite.">
            <Stack><Example ok text="FinStats reads from Jellyfin; it never writes there." /><Example ok={false} text="FinStats reads from Jellyfin - it never writes there." /></Stack>
          </Card>
          <Card title="What it does, never how many" sub="A description meant to stay put names the kinds of things, not a count that changes with the code.">
            <Stack><Example ok text="Buttons, fields, cards, tables, dialogs, menus, toasts and charts." /><Example ok={false} text="48 components and 120 icons." /></Stack>
          </Card>
          <Card title="Invented data only" sub="Screenshots, examples, tests and commit messages use made-up people, titles and addresses, never a real server’s.">
            <Stack><Example ok text="alice watched Big Buck Bunny from 192.168.1.10." /><Example ok={false} text="A real name, a real title, a real address." /></Stack>
          </Card>
          <Card title="Links say where they go" sub="A link that is an action reads as one and ends in an arrow; items in a row are joined by a middle dot, as a series and its episode are.">
            <Stack><Example ok text="See FinUI → · Read the docs →" /><Example ok={false} text="Click here" /></Stack>
          </Card>
          <Card title="Said plainly" sub="FinStats’ README says how it is built: with AI assistance, test-first, reviewed, run against a real server before each release. It names no model version, and changes if one of those stops being true." />
          <Card title="Commit messages" sub="Conventional, a scope where one fits. The subject says what changed, as a phrase; the body says why. No attribution to any AI model or tool.">
            <Stack><Example ok text="feat(ui): the logo inside a page is the bare mark" /><Example ok={false} text="Updated stuff" /></Stack>
          </Card>
        </Grid>
      )],
      ['repositories', 'In the repositories', 'database', 'The masters live here; each repository keeps byte-identical copies of what it serves, and nothing else of the brand.', () => (
        <Stack>
          <Table head={['Repository', 'Keeps', 'For']} rows={[
            ['FinStats', <Mono>web/assets/logo.svg, mark-light.svg, mark-dark.svg, apple-touch-icon.png, web/favicon.ico</Mono>, 'The README, the favicon, the sidebar, top bar, sign-in and public profile'],
            ['FinUI', <Mono>logo.svg, mark-light.svg, mark-dark.svg</Mono>, 'The README, the favicon and the gallery’s top bar'],
            ['FinMotion', <Mono>site/logo.svg, mark-light.svg, mark-dark.svg</Mono>, 'The README, the favicon and the site’s top bar'],
            ['FinStats docs', <Mono>docs/assets/logo.svg, mark-light.svg, mark-dark.svg</Mono>, 'The README, the favicon and the header'],
            ['Quality Assurance', <Mono>logo.svg, mark-light.svg, mark-dark.svg</Mono>, 'The README'],
          ]} />
          <Callout tone="info" title="A logo changes here first">The SVG in assets/svg/ (the wordmarks drawn again by tools/make-wordmarks.py), then tools/render-png.sh, then a copy into each repository that keeps it, in the same sitting.</Callout>
        </Stack>
      )],
    ],
  },
];
