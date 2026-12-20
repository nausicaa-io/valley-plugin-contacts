"""Expand a stroked 24-grid icon into one fill-only path (nonzero fill rule).

Usage, from the repository root: python3 tooling/outline-icon.py icon.svg
The output is `CONTACT_PLACES_ICON.path` in src/contactPlaces.ts (Map draws it fill-only).

Every stroke segment becomes a band (line: rectangle, arc: annular sector) and every vertex a disc of
half the stroke width, which gives round caps and joins. All pieces wind clockwise (a stroked circle's hole
winds the other way), so with the nonzero fill rule their union is exactly the stroked shape. Tinted second tones (fill-opacity) are dropped.
Supports circle, ellipse with rx == ry, and paths of M/L/H/V/A/Z (absolute and relative).
"""
import math
import re
import sys
import xml.etree.ElementTree as ET


def f(v):
    s = f'{round(v, 2):.2f}'.rstrip('0').rstrip('.')
    return '0' if s == '-0' else s


def disc(c, r):
    x, y = c
    return f'M{f(x + r)} {f(y)}A{f(r)} {f(r)} 0 1 1 {f(x - r)} {f(y)}A{f(r)} {f(r)} 0 1 1 {f(x + r)} {f(y)}Z'


def line_band(p, q, w):
    dx, dy = q[0] - p[0], q[1] - p[1]
    n = math.hypot(dx, dy)
    if n < 1e-9:
        return ''
    nx, ny = -dy / n * w, dx / n * w
    pts = [(p[0] + nx, p[1] + ny), (q[0] + nx, q[1] + ny), (q[0] - nx, q[1] - ny), (p[0] - nx, p[1] - ny)]
    area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(pts, pts[1:] + pts[:1]))
    if area < 0:
        pts.reverse()
    return 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in pts) + 'Z'


def arc_center(p, q, r, large, sweep):
    mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
    dx, dy = (q[0] - p[0]) / 2, (q[1] - p[1]) / 2
    d = math.hypot(dx, dy)
    r = max(r, d)
    h = math.sqrt(max(r * r - d * d, 0))
    ux, uy = -dy / d, dx / d
    sign = 1 if large != sweep else -1
    return (mx + sign * h * ux, my + sign * h * uy), r


def arc_band(p, q, r, large, sweep, w):
    c, r = arc_center(p, q, r, large, sweep)
    if not sweep:
        p, q = q, p
    a0 = math.atan2(p[1] - c[1], p[0] - c[0])
    a1 = math.atan2(q[1] - c[1], q[0] - c[0])
    span = (a1 - a0) % math.tau
    if span < 1e-9:
        span = math.tau
    ro, ri = r + w, max(r - w, 0)
    pt = lambda rr, a: (c[0] + rr * math.cos(a), c[1] + rr * math.sin(a))
    steps = [a0 + span * k / 2 for k in range(3)] if span > math.pi / 2 else [a0, a0 + span]
    o, i = [pt(ro, a) for a in steps], [pt(ri, a) for a in reversed(steps)]
    d = f'M{f(o[0][0])} {f(o[0][1])}' + ''.join(f'A{f(ro)} {f(ro)} 0 0 1 {f(x)} {f(y)}' for x, y in o[1:])
    d += f'L{f(i[0][0])} {f(i[0][1])}' + ''.join(f'A{f(ri)} {f(ri)} 0 0 0 {f(x)} {f(y)}' for x, y in i[1:])
    return d + 'Z'


def path_pieces(d, w):
    tokens = re.findall(r'[MmLlHhVvAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?', d)
    out, i, cmd = [], 0, None
    cur = start = (0.0, 0.0)
    verts = []

    def num():
        nonlocal i
        v = float(tokens[i]); i += 1
        return v

    while i < len(tokens):
        if re.match(r'[A-Za-z]', tokens[i]):
            cmd = tokens[i]; i += 1
            if cmd in 'Zz':
                out.append(line_band(cur, start, w)); cur = start
                continue
        elif cmd is None:
            raise ValueError('path data must start with a command')
        rel = cmd.islower()
        c = cmd.upper()
        if c == 'M':
            x, y = num(), num()
            cur = start = (cur[0] + x, cur[1] + y) if rel else (x, y)
            verts.append(cur)
            cmd = 'l' if rel else 'L'
        elif c in 'LHV':
            if c == 'L':
                x, y = num(), num()
                nxt = (cur[0] + x, cur[1] + y) if rel else (x, y)
            elif c == 'H':
                x = num(); nxt = (cur[0] + x if rel else x, cur[1])
            else:
                y = num(); nxt = (cur[0], cur[1] + y if rel else y)
            out.append(line_band(cur, nxt, w)); cur = nxt; verts.append(cur)
        elif c == 'A':
            rx, ry, _rot, large, sweep, x, y = (num() for _ in range(7))
            if abs(rx - ry) > 1e-6:
                raise ValueError('elliptical arcs are not supported')
            nxt = (cur[0] + x, cur[1] + y) if rel else (x, y)
            out.append(arc_band(cur, nxt, rx, int(large), int(sweep), w)); cur = nxt; verts.append(cur)
        else:
            raise ValueError(f'unsupported command {cmd}')
    out += [disc(v, w) for v in verts]
    return out


def outline(svg_text):
    root = ET.fromstring(svg_text)
    if root.get('viewBox') != '0 0 24 24':
        raise ValueError('expects viewBox 0 0 24 24')
    w = float(root.get('stroke-width', '1')) / 2
    pieces = []
    for el in root.iter():
        tag = el.tag.split('}')[-1]
        stroked = el.get('stroke', root.get('stroke', 'none')) != 'none'
        if tag == 'svg' or not stroked:
            continue
        if tag in ('circle', 'ellipse'):
            cx, cy = float(el.get('cx')), float(el.get('cy'))
            r = float(el.get('r') or el.get('rx'))
            if tag == 'ellipse' and abs(float(el.get('rx')) - float(el.get('ry'))) > 1e-6:
                raise ValueError('ellipses are not supported')
            pieces.append(disc((cx, cy), r + w))
            ri = r - w
            if ri > 0:
                pieces.append(f'M{f(cx + ri)} {f(cy)}A{f(ri)} {f(ri)} 0 1 0 {f(cx - ri)} {f(cy)}A{f(ri)} {f(ri)} 0 1 0 {f(cx + ri)} {f(cy)}Z')
        elif tag == 'path':
            pieces += path_pieces(el.get('d'), w)
        elif tag != 'g':
            raise ValueError(f'unsupported element {tag}')
    return ''.join(p for p in pieces if p)


if __name__ == '__main__':
    print(outline(open(sys.argv[1]).read()))
