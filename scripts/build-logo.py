"""Builds the logo SVGs in public/logo from the Anton and Inter Tight outlines (both SIL OFL).
Usage: python scripts/build-logo.py <Anton-Regular.ttf> <InterTight[wght].ttf>
"""
import sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.varLib import instancer

def outline(font, text, tracking=0):
    gs = font.getGlyphSet(); cmap = font.getBestCmap()
    x = 0; parts = []; b = [1e9, 1e9, -1e9, -1e9]
    for ch in text:
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs); gs[g].draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
        bp = BoundsPen(gs); gs[g].draw(TransformPen(bp, (1, 0, 0, -1, x, 0)))
        if bp.bounds:
            q = bp.bounds; b = [min(b[0], q[0]), min(b[1], q[1]), max(b[2], q[2]), max(b[3], q[3])]
        parts.append(pen.getCommands()); x += gs[g].width + tracking
    return ' '.join(p for p in parts if p), b

def fit(b, cx, cy, h=None, w=None, anchor='center'):
    W = b[2] - b[0]; H = b[3] - b[1]
    k = h / H if h else w / W
    x = (cx - W * k / 2 if anchor == 'center' else cx) - b[0] * k
    return f'translate({x:.3f} {cy + H * k / 2 - b[3] * k:.3f}) scale({k:.6f})', W * k

anton = TTFont(sys.argv[1])
ag, agb = outline(anton, 'AG', tracking=20)
inter = TTFont(sys.argv[2])
i800 = instancer.instantiateVariableFont(TTFont(sys.argv[2]), {'wght': 800})
i600 = instancer.instantiateVariableFont(TTFont(sys.argv[2]), {'wght': 600})
name, nb = outline(i800, 'ALHASSAN GAMAL', tracking=-40)
tag, tb = outline(i600, 'DATA SCIENCE · ANALYTICS', tracking=420)

ag_tf, _ = fit(agb, 32, 30, h=30)
holes = ''.join(f'<circle cx="{x}" cy="{y}" r="3.2"/>' for x, y in [(7, 7), (57, 7), (7, 57), (57, 57)])

def mark(ink='#0d0f0e', line='#1d4ed8', paper='#fff', uid='t'):
    return (f'<defs><mask id="{uid}"><rect width="64" height="64" fill="#fff"/><g fill="#000">{holes}</g></mask></defs>'
            f'<rect x="2" y="2" width="60" height="60" rx="2" fill="{paper}" mask="url(#{uid})"/>'
            f'<path transform="{ag_tf}" fill="{ink}" d="{ag}"/>'
            f'<path d="M17 50.5H47" stroke="{line}" stroke-width="1.8" stroke-dasharray="1.8 1.6"/>')

def tile(fg='#fff', line='#bfdbfe', bg='#1d4ed8'):
    t, _ = fit(agb, 32, 29, h=28)
    return (f'<rect width="64" height="64" rx="13" fill="{bg}"/><path transform="{t}" fill="{fg}" d="{ag}"/>'
            f'<path d="M16 50H48" stroke="{line}" stroke-width="2.2" stroke-dasharray="2.2 2"/>')

svg = lambda vb, body, title: f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
T = 'Alhassan Gamal'
open('public/logo/mark.svg', 'w').write(svg('0 0 64 64', mark(), T))
open('public/logo/mark-green.svg', 'w').write(svg('0 0 64 64', tile(), T))
open('public/favicon.svg', 'w').write(svg('0 0 64 64', tile(), T))

# Lockups: mark + name + tagline, for dark (white text) and light (ink text) backgrounds
n_tf, nw = fit(nb, 80, 25, h=17, anchor='start')
t_tf, tw = fit(tb, 80, 45, h=7.2, anchor='start')
width = 80 + max(nw, tw) + 4
def lock(text, sub, m):
    return (m + f'<path transform="{n_tf}" fill="{text}" d="{name}"/>'
            f'<path transform="{t_tf}" fill="{sub}" d="{tag}"/>')
open('public/logo/lockup-dark-bg.svg', 'w').write(svg(f'0 0 {width:.1f} 64', lock('#fff', '#bfdbfe', mark(uid='a')), T))
open('public/logo/lockup-light-bg.svg', 'w').write(svg(f'0 0 {width:.1f} 64', lock('#0d0f0e', '#1d4ed8', tile()), T))

# Data for the React component
json.dump({'ag': ag, 'agTransform': ag_tf, 'tileTransform': fit(agb, 32, 29, h=28)[0]}, open('src/components/logo-data.json', 'w'))
print('ok', round(width, 1))
