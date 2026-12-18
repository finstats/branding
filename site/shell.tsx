// What the guidelines and the mockups share around their content: the theme kept in this browser, the top bar, and how a
// page starts. Every part of it is one of FinUI's components.

import { useLayoutEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { EmptyState } from '@/components/ui/empty';
import { ThemeSwitch, type Theme } from '@/components/ui/theme-switch';
import { TopBar } from '@/components/ui/top-bar';
import { PAGES } from './pages';
import { keep, kept } from './storage';

const THEME = 'finbranding.theme';
/** The documentation of every project, on its own site. */
export const DOCS = 'https://finstats.no/';

/** The theme of the page, kept in this browser. */
function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const was = kept(THEME);
    return was === 'light' || was === 'dark' ? was : 'device';
  });
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (theme === 'device') delete root.dataset.theme;
    else root.dataset.theme = theme;
    keep(THEME, theme === 'device' ? null : theme);
  }, [theme]);
  return [theme, setTheme] as const;
}

/** The FinStats mark without its tile, as a page wears it: both files, site.css showing the one that fits the theme. */
export const BarMarks = ({ base }: { base: string }) => (['light', 'dark'] as const).map((theme) => (
  <img key={theme} className={`site-logo site-logo--${theme}`} src={`${base}assets/svg/finstats-mark-${theme}.svg`} width={22} height={22} alt="" />
));

/** Set by tools/build-site.mjs: the mockups are built for a local look (--mockups) and never published. */
declare const __MOCKUPS__: boolean;

/** The bar across the top: the name, the seven pages, the mockups (in a local build) and the docs, and the theme. `base` leads to the
 *  guidelines from the page it is on. */
export function Bar({ base, current }: { base: string; current: string | null }) {
  const [theme, setTheme] = useTheme();
  const links = [
    ...PAGES.map((p) => ({ key: p.key, href: `${base}#/${p.key}`, label: p.label })),
    ...(__MOCKUPS__ ? [{ key: 'mockups', href: `${base}mockups/`, label: 'Mockups' }] : []),
    { key: 'docs', href: DOCS, label: 'Docs' },
  ];
  return (
    <TopBar
      brand={{ name: <><BarMarks base={base} />FinStats Branding</>, href: `${base}#/` }}
      label="Pages"
      links={links}
      current={current}
      actions={<ThemeSwitch value={theme} onChange={setTheme} />}
    />
  );
}

/** Draws `app` into #site once every stylesheet has arrived, so nothing is measured (a swatch's values) before FinUI's
 *  rules apply; if it cannot, says so in its place. */
export async function start(app: () => ReactNode, failed: string) {
  const root = createRoot(document.getElementById('site')!);
  try {
    const sheets = [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')];
    await Promise.all(sheets.filter((link) => !link.sheet).map((link) => new Promise((done) => {
      link.addEventListener('load', done);
      link.addEventListener('error', done);
    })));
    root.render(app());
  } catch (e) {
    root.render(<EmptyState title={failed}>{String((e as Error)?.message ?? e)}</EmptyState>);
  }
}
