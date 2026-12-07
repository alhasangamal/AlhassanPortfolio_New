"""Builds the logo SVGs in public/logo and public/favicon.svg, plus src/components/logo-data.json.

The mark is drawn geometrically (no font files needed): an "A" whose crossbar is a rising
trend line, and a "G" whose bar ends in a data point. Usage: python scripts/build-logo.py
"""
import json

NAVY, BLUE, SKY, PALE = '#0b1f44', '#1d4ed8', '#3b82f6', '#93c5fd'

# Letter strokes in a 64x64 box (stroke-linecap/linejoin round).
A = 'M9.5 46 L19.5 18 L29.5 46'
A_BAR = 'M14 37.5 L19 34.5 L25 36'           # crossbar drawn as a small rising line
G = 'M51.7 22.8 A12 12 0 1 0 56 32 H47.5'    # open ring + inward bar
DOT = (47.5, 32)                              # the data point at the end of the G bar
STROKE = 5.4

def mark_body(fg, accent, bg=None, uid='g'):
    tile = ''
    if bg == 'gradient':
        tile = (f'<defs><linearGradient id="{uid}" x1="0" y1="0" x2="1" y2="1">'
                f'<stop offset="0" stop-color="{BLUE}"/><stop offset="1" stop-color="{NAVY}"/></linearGradient></defs>'
                f'<rect width="64" height="64" rx="16" fill="url(#{uid})"/>')
    elif bg:
        tile = f'<rect width="64" height="64" rx="16" fill="{bg}"/>'
    s = f'stroke="{fg}" stroke-width="{STROKE}" stroke-linecap="round" stroke-linejoin="round" fill="none"'
    return (tile + f'<path d="{A}" {s}/><path d="{A_BAR}" {s.replace(str(STROKE), "3.4")}/>'
            f'<path d="{G}" {s}/><circle cx="{DOT[0]}" cy="{DOT[1]}" r="4.1" fill="{accent}" stroke="{fg if bg else "#fff"}" stroke-width="2"/>')

svg = lambda vb, body, title: (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}">'
                               f'<title>{title}</title>{body}</svg>\n')
T = 'Alhassan Gamal'
tile = mark_body('#fff', PALE, 'gradient')
plain = mark_body(NAVY, SKY, '#ffffff')
open('public/favicon.svg', 'w', encoding='utf-8').write(svg('0 0 64 64', tile, T))
open('public/logo/mark.svg', 'w', encoding='utf-8').write(svg('0 0 64 64', tile, T))
open('public/logo/mark-light.svg', 'w', encoding='utf-8').write(svg('0 0 64 64', plain, T))

def lockup(text, sub, uid):
    return (f'<g>{mark_body("#fff", PALE, "gradient", uid)}</g>'
            f'<text x="80" y="31" font-family="Plus Jakarta Sans, Inter, Segoe UI, Arial, sans-serif" font-size="21" font-weight="800" letter-spacing="-0.4" fill="{text}">Alhassan Gamal</text>'
            f'<text x="80" y="50" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="700" letter-spacing="2.4" fill="{sub}">DATA SCIENCE · ANALYTICS · AI</text>')
open('public/logo/lockup-light-bg.svg', 'w', encoding='utf-8').write(svg('0 0 290 64', lockup(NAVY, BLUE, 'l'), T))
open('public/logo/lockup-dark-bg.svg', 'w', encoding='utf-8').write(svg('0 0 290 64', lockup('#ffffff', PALE, 'd'), T))

json.dump({'a': A, 'aBar': A_BAR, 'g': G, 'dot': DOT, 'stroke': STROKE},
          open('src/components/logo-data.json', 'w', encoding='utf-8'), indent=2)
print('logo built')
