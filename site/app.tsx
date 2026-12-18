// The guidelines site: one page, an overview and seven pages switched by the address without a reload, each with the list
// of its own sections beside it. It is made of FinUI (every part a person sees is one of FinUI's components, and site.css
// only lays them out). The words are in pages.tsx.

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { PageHeader } from '@/components/ui/page-header';
import { SectionLayout, SectionNav } from '@/components/ui/sections';
import { ToTop } from '@/components/ui/to-top';
import { Section } from './parts';
import { Overview, PAGES, type Page } from './pages';
import { Bar } from './shell';

function onHash(changed: () => void) {
  addEventListener('hashchange', changed);
  return () => removeEventListener('hashchange', changed);
}

export function App() {
  const main = useRef<HTMLElement>(null);
  const hash = useSyncExternalStore(onHash, () => location.hash);
  const [key = '', at = null] = hash.replace(/^#\/?/, '').split('/');
  const page = PAGES.find((p) => p.key === key) ?? null;
  const shown = page?.key ?? '';

  // Another page is read from its top; a section in the address is scrolled to.
  useLayoutEffect(() => {
    document.title = page ? `${page.label} · FinStats Branding` : 'FinStats Branding';
    window.scrollTo({ top: 0 });
  }, [shown]);
  useEffect(() => {
    if (page && at) document.getElementById(`${page.key}-${at}`)?.scrollIntoView({ block: 'start' });
  }, [hash]);

  // Keys: a number opens a page, [ and ] step through them.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as Element | null)?.closest?.('input, textarea, select, [contenteditable], [role="slider"]')) return;
      const order = ['', ...PAGES.map((p) => p.key)];
      const now = order.indexOf(shown);
      let next: number | null = null;
      if (/^[0-7]$/.test(e.key)) next = Number(e.key);
      else if (e.key === ']') next = Math.min(order.length - 1, now + 1);
      else if (e.key === '[') next = Math.max(0, now - 1);
      if (next == null || next === now) return;
      location.hash = `#/${order[next]}`;
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [shown]);

  return (
    <>
      <Button href="#main" className="site-skip" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>Skip to the page</Button>
      <Bar base="" current={page?.key ?? null} />
      <main ref={main} className="site-main" id="main" tabIndex={-1}>
        {page ? <PageView key={page.key} page={page} at={at} /> : <Overview />}
      </main>
      <footer className="site-foot muted">FinStats, FinUI and FinMotion are free software under the GNU GPL v3. Everything on this page is drawn by FinUI. Keys 1 to 7 open the pages, 0 the overview, [ and ] step through them.</footer>
      <ToTop />
    </>
  );
}

/** A page: its number, its statement and the line under it, its sections in a list beside them. */
function PageView({ page, at }: { page: Page; at: string | null }) {
  const list = page.sections.map(([key, label, icon]) => ({ key, label, icon }));
  const [current, setCurrent] = useState(at || list[0]!.key);

  // The list follows the reader: the first section on screen is the one marked.
  useEffect(() => {
    const seen = new Map<string, boolean>();
    const watching = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target.id, e.isIntersecting);
      const first = list.find((s) => seen.get(`${page.key}-${s.key}`));
      if (first) setCurrent(first.key);
    }, { rootMargin: '-80px 0px -55% 0px' });
    for (const s of list) {
      const el = document.getElementById(`${page.key}-${s.key}`);
      if (el) watching.observe(el);
    }
    return () => watching.disconnect();
  }, [page]);

  return (
    <SectionLayout className="site-sections" nav={<aside className="site-side"><SectionNav base={`#/${page.key}`} sections={list} current={current} label="On this page" /></aside>}>
      <div className="site-page fui-sections__body">
        <div><Chip>{`${page.n} · ${page.label}`}</Chip></div>
        <PageHeader title={page.statement} sub={page.lede} />
        {page.sections.map(([key, label, , sub, draw], i) => (
          <Section key={key} id={`${page.key}-${key}`} n={`${Number(page.n)}.${i + 1}`} title={label} sub={sub}>{draw()}</Section>
        ))}
      </div>
    </SectionLayout>
  );
}
