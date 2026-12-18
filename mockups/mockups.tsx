// FinStats Branding's mockups (/mockups/): candidates for a logo, made of FinUI like the guidelines. Each is shown as a
// page wears it (the bare mark and the name in Inter, on paper and on Obsidian), on its tile and small. Pick one per
// project and Together shows the family as it would stand. Nothing here is a rule until the owner chooses it.

import { useState, type ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Callout } from '@/components/ui/callout';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { PageHeader, SectionHeader } from '@/components/ui/page-header';
import { Segmented } from '@/components/ui/segmented';
import { ThemeFrame } from '@/components/ui/theme-frame';
import { Bar } from '../site/shell';
import { keep, kept } from '../site/storage';
import { PROJECTS, type Candidate, type Project } from './glyphs';

type Scheme = 'light' | 'dark';
type Form = Scheme | 'tile';
type Picks = Record<string, string>;
const PICKS = 'finbranding.mockups';

// ---- a candidate as a picture: today's from its real file, the others drawn from the mask with the project's stops

const hue = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
let uid = 0;
function drawn(p: Project, c: Candidate, form: Form) {
  const u = ++uid;
  const g = form === 'tile' ? 'dark' : form;
  const stops = [hue(`--${p.key}-${g}-0`), hue(`--${p.key}-${g}-1`)];
  const tile = form === 'tile'
    ? `<linearGradient id="t${u}" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${hue(`--${p.key}-tile-0`)}"/><stop offset="1" stop-color="${hue(`--${p.key}-tile-1`)}"/></linearGradient>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${form === 'tile' ? '0 0 64 64' : '12.7 12 40 40'}"><defs>${tile}`
    + `<linearGradient id="a${u}" x1="17" y1="13" x2="54" y2="51" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${stops[0]}"/><stop offset="1" stop-color="${stops[1]}"/></linearGradient>`
    + `<mask id="m${u}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">${c.draw(u)}</mask></defs>`
    + (form === 'tile' ? `<rect width="64" height="64" rx="15" fill="url(#t${u})"/>` : '')
    + `<rect width="64" height="64" fill="url(#a${u})" mask="url(#m${u})"/></svg>`;
}
/** form: 'light' or 'dark' (the bare mark for that ground) or 'tile'. */
function Pic({ p, c, form, size, alt = '' }: { p: Project; c: Candidate; form: Form; size: number; alt?: string }) {
  const src = c.today ? `../assets/svg/${p.key}-${form === 'tile' ? 'logo' : `mark-${form}`}.svg` : `data:image/svg+xml,${encodeURIComponent(drawn(p, c, form))}`;
  return <img src={src} width={size} height={size} alt={alt} decoding="async" />;
}

const Ground = ({ scheme, children }: { scheme: Scheme; children: ReactNode }) =>
  <ThemeFrame scheme={scheme} className="site-ground">{children}</ThemeFrame>;
const Lockup = ({ p, c, scheme }: { p: Project; c: Candidate; scheme: Scheme }) =>
  <span className="fui-top-bar__brand mk-large"><Pic p={p} c={c} form={scheme} size={22} />{p.name}</span>;
const Sizes = ({ p, c, scheme }: { p: Project; c: Candidate; scheme: Scheme }) => (
  <div className="mk-sizes">
    <Pic p={p} c={c} form="tile" size={64} alt={`${p.name}, ${c.name}, on its tile`} />
    <Pic p={p} c={c} form="tile" size={32} />
    <Pic p={p} c={c} form="tile" size={16} />
    <Pic p={p} c={c} form={scheme} size={32} />
    <Pic p={p} c={c} form={scheme} size={16} />
  </div>
);
const Grounds = ({ p, c }: { p: Project; c: Candidate }) => (
  <div className="site-pair">
    {(['light', 'dark'] as const).map((scheme) => <Ground key={scheme} scheme={scheme}><Lockup p={p} c={c} scheme={scheme} /><Sizes p={p} c={c} scheme={scheme} /></Ground>)}
  </div>
);

// ---- the page

export function Mockups() {
  const [picks, setPicks] = useState<Picks>(() => {
    try { return JSON.parse(kept(PICKS) ?? '{}') || {}; } catch { return {}; }
  });
  const picked = (p: Project) => p.candidates.find((c) => c.id === picks[p.key]) || p.candidates[0]!;
  const pick = (p: Project, id: string) => {
    const next = { ...picks, [p.key]: id };
    keep(PICKS, JSON.stringify(next));
    setPicks(next);
  };

  // FinMotion is the one to match: its mark opens every project's grid, so each candidate is seen beside it.
  const motion = PROJECTS.find((p) => p.key === 'finmotion')!;
  const others = PROJECTS.filter((p) => p !== motion);

  return (
    <>
      <Bar base="../" current="mockups" />
      <main className="site-main" id="main">
        <div className="site-page">
          <div><Chip>Mockups</Chip></div>
          <PageHeader title="Into the name" sub="FinMotion’s mark pulls the eye from left to right: its frames fade in towards a tip that points at the word. These are FinStats, FinUI and the docs with that pull, each keeping its own idea." />
          <Callout tone="info" title="Mockups, not rules">Nothing here is used anywhere. A candidate becomes a logo when the owner picks it; then its SVGs go to assets/svg/ and the guidelines follow.</Callout>

          <section className="site-section" id="together">
            <SectionHeader title={<><span className="muted mono">01</span> Together</>} sub="The family with one pick each, as a page and a README would show it." />
            <div className="mk-picks">{PROJECTS.filter((p) => p.candidates.length > 1).map((p) => (
              <div key={p.key} className="site-row">
                <span className="muted">{p.name}</span>
                <Segmented label={`${p.name}'s candidate`} size="sm" value={picked(p).id} options={p.candidates.map((c) => ({ value: c.id, label: c.name }))} onChange={(v) => pick(p, v)} />
              </div>
            ))}</div>
            <div className="site-pair">{(['light', 'dark'] as const).map((scheme) => (
              <Ground key={scheme} scheme={scheme}>
                <div className="mk-family">{PROJECTS.map((p) => <Lockup key={p.key} p={p} c={picked(p)} scheme={scheme} />)}</div>
                <div className="mk-tiles">{PROJECTS.map((p) => <Pic key={p.key} p={p} c={picked(p)} form="tile" size={56} alt={`${p.name}: ${picked(p).name}`} />)}</div>
              </Ground>
            ))}</div>
          </section>

          {others.map((p, i) => (
            <section key={p.key} className="site-section" id={p.key}>
              <SectionHeader title={<><span className="muted mono">{String(i + 2).padStart(2, '0')}</span> {p.name}</>} sub={`${p.candidates.length - 1} candidates beside today’s, and FinMotion’s to match.`} />
              <div className="site-grid site-grid--2">
                <Card title={`${motion.name}: ${motion.candidates[0]!.name}`} sub="The one to match, beside every candidate." actions={<Badge>Reference</Badge>}>
                  <Grounds p={motion} c={motion.candidates[0]!} />
                </Card>
                {p.candidates.map((c) => {
                  const on = picked(p).id === c.id;
                  return (
                    <Card key={c.id} id={`${p.key}-${c.id}`} title={c.name} sub={c.idea} actions={<>
                      {c.today && <Badge>Today</Badge>}
                      {p.candidates.length > 1 && <Button size="sm" variant={on ? 'primary' : 'default'} onClick={() => pick(p, c.id)}>{on ? 'In Together' : 'Show in Together'}</Button>}
                    </>}>
                      <Grounds p={p} c={c} />
                    </Card>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </main>
      <footer className="site-foot muted">Mockups for FinStats Branding. Everything on this page is drawn by FinUI.</footer>
    </>
  );
}
