#!/usr/bin/env python3
"""Draws each project's wordmark: its bare mark and its name, the name as real outlines of Inter, so the file is the
same everywhere and needs no font. Set as FinUI's top bar sets the brand: the name at 19/22 of the mark's height,
weight 750, tracking -0.03 em, 8/22 of the mark apart, its line box centred on the mark. One file per ground, as the
bare marks are: the ink of FinUI's --text-strong by day and by night.

  python3 tools/make-wordmarks.py            writes assets/svg/<project>-wordmark-light.svg and -dark.svg

Needs fonttools, brotli and uharfbuzz (pip install fonttools brotli uharfbuzz) and FinUI beside this repository (or
FINUI_DIR) for Inter. Then run tools/render-png.sh for the PNGs.
"""
import io
import os
import re
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
import uharfbuzz as hb

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
FINUI = os.environ.get('FINUI_DIR', os.path.join(ROOT, '..', 'finui'))
FONT = os.path.join(FINUI, 'fonts', 'inter-latin-wght-normal.woff2')

PROJECTS = {'finstats': 'FinStats', 'finui': 'FinUI', 'finmotion': 'FinMotion', 'docs': 'FinStats docs', 'qa': 'Quality Assurance'}
INK = {'light': '#24211c', 'dark': '#ececec'}   # FinUI's --text-strong, by day and by night
MARK = 64                                       # the mark's height, in the wordmark's own units
SIZE = MARK * 19 / 22                           # the name, as the top bar sets it beside a 22 px mark
GAP = MARK * 8 / 22
WEIGHT = 750
TRACKING = -0.03                                # em


def load_font():
    if not os.path.exists(FONT):
        sys.exit(f'no Inter at {FONT} (put FinUI beside FinBranding, or set FINUI_DIR)')
    font = TTFont(FONT)
    font.flavor = None
    font = instancer.instantiateVariableFont(font, {'wght': WEIGHT})
    data = io.BytesIO()
    font.save(data)
    return font, data.getvalue()


def name_path(font, data, text):
    """The name as one path, its baseline at y = 0 and its first glyph at x = 0; and its width."""
    upem = font['head'].unitsPerEm
    face = hb.Face(data)
    hbfont = hb.Font(face)
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(hbfont, buf, {'kern': True, 'liga': True})
    glyphs = font.getGlyphSet()
    order = font.getGlyphOrder()
    scale = SIZE / upem
    track = TRACKING * SIZE
    pen = SVGPathPen(glyphs, lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
    x = 0.0
    infos, positions = buf.glyph_infos, buf.glyph_positions
    for i, (info, pos) in enumerate(zip(infos, positions)):
        name = order[info.codepoint]
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x + pos.x_offset * scale, -pos.y_offset * scale)))
        x += pos.x_advance * scale + (track if i < len(infos) - 1 else 0)
    return pen.getCommands(), x


def mark_inner(project, theme):
    svg = open(os.path.join(ROOT, 'assets', 'svg', f'{project}-mark-{theme}.svg')).read()
    inner = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1)
    return re.sub(r'\s*<title>.*?</title>', '', inner).strip('\n')


def main():
    font, data = load_font()
    hhea = font['hhea']
    upem = font['head'].unitsPerEm
    ascent, descent = hhea.ascent * SIZE / upem, -hhea.descent * SIZE / upem
    # CSS line-height 1 centres the font's content area on the mark: the baseline sits where that puts it.
    baseline = MARK / 2 - (ascent + descent) / 2 + ascent
    for project, title in PROJECTS.items():
        d, width = name_path(font, data, title)
        w = MARK + GAP + width
        for theme in ('light', 'dark'):
            out = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {MARK}" role="img" aria-label="{title}">
  <title>{title}</title>
  <!-- The bare mark ({project}-mark-{theme}.svg) and the name in Inter {WEIGHT}, drawn by tools/make-wordmarks.py. -->
  <svg width="{MARK}" height="{MARK}" viewBox="12.7 12 40 40">
{mark_inner(project, theme)}
  </svg>
  <path transform="translate({MARK + GAP:.2f} {baseline:.2f})" fill="{INK[theme]}" d="{d}"/>
</svg>
'''
            path = os.path.join(ROOT, 'assets', 'svg', f'{project}-wordmark-{theme}.svg')
            open(path, 'w').write(out)
            print(os.path.relpath(path, ROOT))


if __name__ == '__main__':
    main()
