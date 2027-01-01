#!/usr/bin/env python3
"""
Stand-in frames for the poster wall, until the real footage arrives (docs/poster-wall-frames.md).

One London brick wall, drawn from one spot. Over 144 frames the four posters in docs/poster-wall/
(made by `pnpm poster-art`) are pasted up one after another: paste brushed onto the bricks, each
poster laid top edge first and brushed flat from the middle out, wet and a little see-through at
first. The light goes from an overcast morning through low afternoon sun to blue dusk, when the
street lamp comes on. Shot 5 pushes in on the flyer's torn corner and pulls back out.

    pnpm wall-frames                      every frame, both sets, plus the studio stand-ins
    pnpm wall-frames --only land          one set
    pnpm wall-frames --frames 1,41,74     just these frames (1-based), for checking

Writes public/wall/{land,port}/frame_0001.webp ... and public/studio/{mira,sam}.webp.
Needs Python 3 with Pillow and numpy.

Everything is measured on the wall in centimetres, with the top-left corner of the last poster
(Kiln Street Cinema) at 0, 0 and y going down. A camera is (left, top, pixels per centimetre).
"""
import argparse
import math
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ART = os.path.join(ROOT, "docs", "poster-wall")
OUT = os.path.join(ROOT, "public", "wall")
N = 144

# The Kiln Street poster lands in the box the page links to: 620, 180, 360 × 510 wide; 205, 390, 400 × 566 upright
SETS = {
    "land": dict(w=1600, h=900, cam=(-620 / 7.2, -180 / 7.2, 7.2)),
    "port": dict(w=810, h=1440, cam=(-205 / 8.0, -390 / 8.0, 8.0)),
}
GROUND = 95.0  # where the wall meets the pavement
F32 = np.float32


# ---------------------------------------------------------------- small helpers

def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def ease(t):
    t = min(1.0, max(0.0, t))
    return t * t * (3 - 2 * t)


def ramp(f, a, b):
    """0 before frame a, 1 after frame b, eased in between"""
    return ease((f - a) / float(b - a)) if b > a else float(f >= b)


def lerp(a, b, t):
    return a + (b - a) * t


def _hash(ix, iy, seed):
    h = (ix.astype(np.int64) * 374761393 + iy.astype(np.int64) * 668265263 + seed * 1442695041) & 0xFFFFFFFF
    h = ((h ^ (h >> 13)) * 1274126177) & 0xFFFFFFFF
    h = h ^ (h >> 16)
    return (h & 0xFFFFFF).astype(F32) / F32(0xFFFFFF)


def vnoise(x, y, seed=0):
    xi = np.floor(x)
    yi = np.floor(y)
    fx = (x - xi).astype(F32)
    fy = (y - yi).astype(F32)
    xi = xi.astype(np.int64)
    yi = yi.astype(np.int64)
    u = fx * fx * (3 - 2 * fx)
    v = fy * fy * (3 - 2 * fy)
    a = _hash(xi, yi, seed)
    b = _hash(xi + 1, yi, seed)
    c = _hash(xi, yi + 1, seed)
    d = _hash(xi + 1, yi + 1, seed)
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v


def fbm(x, y, freq, octaves=4, seed=0, gain=0.5):
    total = 0.0
    amp = 1.0
    norm = 0.0
    for o in range(octaves):
        total = total + amp * vnoise(x * freq, y * freq, seed + o * 17)
        norm += amp
        amp *= gain
        freq *= 2.03
    return total / norm


def grid(cam, w, h):
    x0, y0, s = cam
    X = (x0 + (np.arange(w, dtype=F32) + 0.5) / s).astype(F32)
    Y = (y0 + (np.arange(h, dtype=F32) + 0.5) / s).astype(F32)
    return np.meshgrid(X, Y)


def to_px(cam, x, y):
    x0, y0, s = cam
    return (x - x0) * s, (y - y0) * s


# ---------------------------------------------------------------- the wall

BRICK_L, BRICK_H = 22.5, 7.5
PALETTE = np.array(
    [[190, 170, 128], [176, 154, 112], [156, 134, 98], [116, 102, 84], [168, 126, 100], [148, 142, 128]], F32
) / 255
CUM = np.array([0.34, 0.62, 0.82, 0.9, 0.96, 1.0])

# old, faded scraps of paper left on the wall: centre x, y, width, height, angle, colour
SCRAPS = [
    (-62, 18, 16, 11, 8, (0.74, 0.79, 0.83)),
    (-40, 76, 22, 8, -4, (0.88, 0.86, 0.8)),
    (-79, -12, 10, 14, 3, (0.87, 0.72, 0.74)),
    (-21, 82, 9, 6, 12, (0.86, 0.84, 0.76)),
    (96, 6, 11, 18, -6, (0.86, 0.85, 0.79)),
    (131, 58, 9, 8, 20, (0.8, 0.82, 0.62)),
    (84, 74, 14, 7, -2, (0.9, 0.78, 0.66)),
]


def wall(X, Y):
    """Colour (h, w, 3), height in cm (h, w) and how much paste sheen there is (h, w)"""
    row = np.floor(Y / BRICK_H)
    off = (row % 2) * (BRICK_L / 2)
    col = np.floor((X + off) / BRICK_L)
    u = X + off - col * BRICK_L
    v = Y - row * BRICK_H
    edge = np.minimum(np.minimum(u, BRICK_L - u), np.minimum(v, BRICK_H - v))
    e = edge + (fbm(X, Y, 0.7, 3, seed=3) - 0.5) * 0.4
    brick = smooth(0.36, 0.66, e)

    r = _hash(col, row, 11)
    base = PALETTE[np.searchsorted(CUM, r)]
    jitter = 0.9 + 0.2 * _hash(col, row, 12)
    mott = 0.86 + 0.28 * fbm(X, Y, 0.35, 3, seed=5)
    speck = 1 - 0.12 * np.clip((vnoise(X * 1.1, Y * 1.1, 7) - 0.7) * 4, 0, 1)
    streak = fbm(X * 0.25, Y * 0.04, 1.0, 3, seed=9)
    soot = 1 - 0.22 * np.clip((streak - 0.5) * 2.5, 0, 1)
    grime = 1 - 0.1 * np.clip((20 - Y) / 80, 0, 1)
    shade = (jitter * mott * speck * soot * grime)[..., None]
    mortar = np.array([0.62, 0.6, 0.56], F32) * (0.88 + 0.2 * fbm(X, Y, 0.8, 2, seed=21))[..., None] * soot[..., None]
    A = mortar * (1 - brick[..., None]) + base * shade * brick[..., None]
    H = brick * 0.8 + 0.1 * fbm(X, Y, 0.6, 2, seed=4)

    # ghosts of old paste, pale and blotchy
    g = fbm(X, Y, 0.05, 3, seed=31)
    ghost = (np.clip((g - 0.58) * 5, 0, 1) * 0.35)[..., None]
    A = A * (1 - ghost) + np.array([0.82, 0.8, 0.75], F32) * ghost

    for cx, cy, sw, sh, ang, colour in SCRAPS:
        a = math.radians(ang)
        lx = (X - cx) * math.cos(a) + (Y - cy) * math.sin(a)
        ly = -(X - cx) * math.sin(a) + (Y - cy) * math.cos(a)
        rag = (fbm(X, Y, 1.3, 3, seed=41) - 0.5) * 2.4
        d = np.minimum(sw / 2 - np.abs(lx), sh / 2 - np.abs(ly)) + rag
        m = smooth(0, 0.25, d) * (fbm(X, Y, 0.25, 2, seed=43) < 0.66)
        dirt = 0.82 + 0.18 * smooth(0, 2.5, d)
        paper = np.array(colour, F32) * (0.92 + 0.08 * fbm(X, Y, 2.0, 2, seed=45))[..., None] * dirt[..., None]
        A = A * (1 - m[..., None]) + paper * m[..., None]
        H = H + m * (0.86 - H) * 0.6

    # the pavement, and the dark line where it meets the wall
    pave = Y > GROUND
    if pave.any():
        slab = np.array([0.5, 0.49, 0.47], F32) * (0.85 + 0.3 * fbm(X, Y, 0.6, 3, seed=51))[..., None]
        joint = (np.abs(((X + 13) % 60) - 30) > 29.6) | (np.abs(Y - 99.5) < 0.25)
        slab = slab * np.where(joint, 0.6, 1.0)[..., None]
        A = np.where(pave[..., None], slab, A)
        H = np.where(pave, 0.0, H)
    ao = np.clip((Y - (GROUND - 7)) / 7, 0, 1) * (Y <= GROUND)
    A = A * (1 - 0.3 * ao)[..., None]
    return A.astype(F32), H.astype(F32), np.zeros_like(H)


# ---------------------------------------------------------------- the posters

class Poster:
    def __init__(self, name, x, y, w, rot, seed, torn=False):
        img = Image.open(os.path.join(ART, f"poster_{name}.png")).convert("RGB")
        self.name = name
        self.x, self.y, self.w = x, y, w
        self.h = w * img.height / img.width
        self.rot = math.radians(rot)
        self.seed = seed
        self.torn = torn
        self.levels = []
        for k in (1, 2, 4):
            im = img if k == 1 else img.resize((img.width // k, img.height // k), Image.LANCZOS)
            self.levels.append(np.asarray(im, F32) / 255)
        # long creases, mostly running from the top corners, where the paper was held
        rng = np.random.default_rng(seed)
        self.creases = [
            (rng.uniform(0.1, 0.9) * w, rng.uniform(0.05, 0.95) * self.h, rng.uniform(0, math.pi), rng.uniform(0.5, 1.3), rng.uniform(-1, 1), rng.uniform(8, 26))
            for _ in range(9)
        ]

    def texture(self, s):
        """The smallest copy that still has a texel for every pixel at this size"""
        per_cm = [lv.shape[1] / self.w for lv in self.levels]
        for i in (2, 1, 0):
            if per_cm[i] >= s * 0.9:
                return self.levels[i]
        return self.levels[0]

    def local(self, X, Y):
        c, s = math.cos(self.rot), math.sin(self.rot)
        dx, dy = X - self.x, Y - self.y
        return dx * c + dy * s, -dx * s + dy * c

    def to_wall(self, u, v):
        c, s = math.cos(self.rot), math.sin(self.rot)
        return self.x + u * c - v * s, self.y + u * s + v * c

    def wrinkles(self, u, v):
        h = 0.25 * (fbm(u, v, 0.12, 3, seed=self.seed) - 0.5)
        for cx, cy, a, width, height, length in self.creases:
            du, dv = u - cx, v - cy
            along = du * math.cos(a) + dv * math.sin(a)
            across = -du * math.sin(a) + dv * math.cos(a)
            h = h + height * 0.45 * np.exp(-(across / width) ** 2) * np.exp(-(along / length) ** 2)
        return h

    def tear(self, u, v):
        """How much of the paper is still there: the flyer's bottom-right corner is torn away"""
        if not self.torn:
            return np.ones_like(u)
        d = (self.w - u) + (self.h - v) - 9.5 + (fbm(u, v, 0.7, 4, seed=self.seed + 5) - 0.5) * 3.2
        return smooth(-0.08, 0.08, d)


POSTERS = [
    Poster("slack-water-records", 14, -10, 50, -1.2, 3),
    Poster("spoke-and-mend", -14, -4, 50, 0.8, 7),
    Poster("gig-flyer", 38, -16, 30, 2.5, 11, torn=True),
    Poster("kiln-street-cinema", 0, 0, 50, -0.0, 13),
]
SW, SM, GF, KS = POSTERS


# ---------------------------------------------------------------- what happens when (frames 1-based)

# laid: the frames over which the paper comes down the wall, top edge first;
# smooth: the frames over which it's brushed flat from the middle out;
# gone: when the last wrinkle the brush missed has relaxed
TIMELINE = {
    "slack-water-records": dict(laid=(42, 50), smooth=(50, 74), gone=88),
    "spoke-and-mend": dict(laid=(76, 80), smooth=(80, 88), gone=96),
    "gig-flyer": dict(laid=(90, 93), smooth=(93, 100), gone=110),
    "kiln-street-cinema": dict(laid=(129, 133), smooth=(133, 140), gone=150),
}
# the paste brushed onto the bricks before the first poster: three strokes down the wall
STROKES = [(22, 27, 31), (39, 32, 36), (56, 37, 41)]
PASTE_TOP, PASTE_BOTTOM = -13.0, 63.0


def poster_state(p, f):
    t = TIMELINE[p.name]
    if f < t["laid"][0]:
        return None
    laid = 1.0 if f >= t["laid"][1] else (f - t["laid"][0] + 1) / float(t["laid"][1] - t["laid"][0] + 1)
    flat = ramp(f, t["smooth"][0], t["smooth"][1]) * 0.97 + 0.03 * ramp(f, t["smooth"][1], t["gone"])
    wet = math.exp(-max(0, f - t["laid"][0]) / (12.0 if p is KS else 26.0))
    return dict(laid=laid, flat=flat, wet=wet)


def camera(name, f):
    base = SETS[name]["cam"]
    w, h = SETS[name]["w"], SETS[name]["h"]
    x0, y0, s0 = base
    if f < 107 or f > 128:
        return base
    # in to frame 118, hold, back out to the wide framing by 128
    k = ramp(f, 107, 117) if f <= 118 else 1 - ramp(f, 119, 128)
    zoom = lerp(1.0, 3.0 if name == "land" else 2.6, k)
    c0 = (x0 + w / (2 * s0), y0 + h / (2 * s0))
    target = (64.0, 22.0)
    cx, cy = lerp(c0[0], target[0], k), lerp(c0[1], target[1], k)
    s = s0 * zoom
    return (cx - w / (2 * s), cy - h / (2 * s), s)


def light(f):
    """ambient colour, sun colour, sun direction, how far the evening shadow has come, lamp"""
    morning = np.array([0.95, 0.97, 1.02], F32)
    noon = np.array([0.6, 0.65, 0.76], F32)
    dusk = np.array([0.24, 0.28, 0.46], F32)
    if f <= 75:
        amb = morning
    elif f <= 106:
        amb = lerp(morning, noon, ramp(f, 75, 106))
    elif f <= 128:
        amb = noon
    else:
        amb = lerp(noon, dusk, ramp(f, 128, 142))
    k = lerp(0.2, 0.95, ramp(f, 75, 106)) * (1 - ramp(f, 128, 139))
    warm = ramp(f, 75, 106)
    sun = np.array([lerp(1.0, 1.28, warm), lerp(1.0, 1.02, warm), lerp(1.0, 0.72, warm)], F32) * k
    d = np.array([lerp(-0.2, -0.84, warm), lerp(-0.5, -0.22, warm), lerp(0.84, 0.5, warm)], F32)
    d = d / np.linalg.norm(d)
    # the shadow of the buildings opposite creeps across the wall from the left in the evening
    shadow_edge = lerp(-260, 60, ramp(f, 112, 138))
    lamp = 0.0 if f < 138 else (0.5 if f == 138 else (0.08 if f == 139 else 1.0))
    return amb, sun, d, shadow_edge, lamp


def brush_path(f):
    """Where the brush is (wall cm), the way it's moving, and whether it's in the bucket. None: no hand."""
    if 21 <= f <= 24:  # loading the brush
        t = (f - 21) / 3.0
        return (43.0, lerp(66, 80, math.sin(t * math.pi)), (0, -1), True)
    if 24 < f < 27:
        t = (f - 24) / 3.0
        return (lerp(43, 22, t), lerp(70, PASTE_TOP + 4, t), (0, -1), False)
    for x, a, b in STROKES:
        if a <= f <= b:
            t = (f - a) / float(b - a)
            return (x, lerp(PASTE_TOP + 4, PASTE_BOTTOM - 4, t), (0, 1), False)
    if 31 < f < 32 or 36 < f < 37:
        return None
    for p in POSTERS:
        t = TIMELINE[p.name]
        la, lb = t["laid"]
        sa, sb = t["smooth"]
        if la <= f < sa:  # running along under the edge as it comes down
            k = (f - la + 1) / float(lb - la + 1)
            u = p.w * (0.5 + 0.32 * math.sin(k * math.pi * 2.2))
            return p.to_wall(u, max(4.0, k * p.h - 4)) + ((0, 1), False)
        if sa <= f <= sb:  # brushing out from the middle in a slow spiral
            k = (f - sa) / float(max(1, sb - sa))
            r = 0.12 + 0.86 * k
            ang = -math.pi / 2 + k * math.pi * 3.25
            u = p.w / 2 + math.cos(ang) * r * p.w * 0.44
            v = p.h / 2 + math.sin(ang) * r * p.h * 0.44
            tang = (-math.sin(ang), math.cos(ang))
            return p.to_wall(u, v) + (tang, False)
    if 141 <= f <= 142:  # taking the hand away
        t = (f - 140) / 2.0
        return (lerp(46, 120, t), lerp(66, 130, t), (1, 1), False)
    return None


def bucket_shown(f):
    return 21 <= f <= 74 or 76 <= f <= 100 or 129 <= f <= 142


# ---------------------------------------------------------------- drawing one frame

def shade(A, H, wet, X, Y, s, f):
    amb, sun, d, edge, lamp = light(f)
    gy, gx = np.gradient(H)
    nx, ny = -gx * s, -gy * s
    nz = np.ones_like(H)
    inv = 1 / np.sqrt(nx * nx + ny * ny + 1)
    nx, ny, nz = nx * inv, ny * inv, nz * inv
    diff = np.clip(nx * d[0] + ny * d[1] + nz * d[2], 0, 1)
    lit = smooth(-14, 14, (X * 0.72 - Y * 0.45) - edge)
    C = A * (amb * (0.55 + 0.45 * nz)[..., None]) + A * (sun * (diff * lit)[..., None])
    # wet paste shines; under a grey sky the shine is broad, under the sun it's sharp
    hx, hy, hz = d[0], d[1], d[2] + 1
    hn = math.sqrt(hx * hx + hy * hy + hz * hz)
    spec = np.clip((nx * hx + ny * hy + nz * hz) / hn, 0, 1)
    gloss = lerp(8, 40, ramp(f, 75, 106))
    C = C + (wet * spec ** gloss * lerp(0.18, 0.5, ramp(f, 75, 106)))[..., None] * (0.6 + sun.mean() * lit[..., None])
    if lamp > 0:
        # the lamp hangs above the frame, just right of the post, and lights the wall in a warm pool
        px, py, pz = 104.0 - X, -70.0 - Y, 55.0 - H
        dist = np.sqrt(px * px + py * py + pz * pz)
        ndl = np.clip((nx * px + ny * py + nz * pz) / dist, 0, 1)
        fall = 1 / (1 + (dist / 120) ** 2)
        pool = 0.45 + 0.55 * smooth(110, 20, np.sqrt((X - 30) ** 2 + (Y - 34) ** 2))
        C = C + A * (np.array([1.2, 0.84, 0.52], F32) * (lamp * 3.4 * ndl * fall * pool)[..., None])
    return C


def paste_on_wall(A, H, wet, X, Y, f):
    """The wet patch the brush leaves before the first poster"""
    if f < 27:
        return
    cover = np.zeros_like(H)
    for x, a, b in STROKES:
        if f < a:
            continue
        t = 1.0 if f >= b else (f - a) / float(b - a)
        bottom = lerp(PASTE_TOP + 4, PASTE_BOTTOM - 4, t) + 4
        ragx = (fbm(X, Y, 0.6, 3, seed=61 + x) - 0.5) * 3
        ragy = (fbm(X, Y, 0.5, 2, seed=62 + x) - 0.5) * 4
        m = smooth(0, 1.2, 10.5 - np.abs(X - x) + ragx) * smooth(0, 1.5, bottom - Y + ragy) * smooth(0, 1.5, Y - PASTE_TOP + ragy)
        cover = np.maximum(cover, m)
    dry = math.exp(-max(0, f - 27) / 40.0)
    streaks = 0.85 + 0.15 * fbm(X * 3.0, Y * 0.25, 1.0, 2, seed=63)
    amount = cover * streaks * (0.35 + 0.65 * dry)
    A *= (1 - 0.3 * amount)[..., None]
    wet[:] = np.maximum(wet, amount * (0.4 + 0.6 * dry))


def paste_poster(A, H, wet, X, Y, cam, p, st, f, light_dir):
    s = cam[2]
    # only the pixels near the poster
    corners = [p.to_wall(u, v) for u, v in ((0, 0), (p.w, 0), (0, p.h), (p.w, p.h))]
    xs = [to_px(cam, cx, cy)[0] for cx, cy in corners]
    ys = [to_px(cam, cx, cy)[1] for cx, cy in corners]
    pad = int(3 * s) + 4
    hgt, wdt = H.shape
    x0, x1 = max(0, int(min(xs)) - pad), min(wdt, int(max(xs)) + pad)
    y0, y1 = max(0, int(min(ys)) - pad), min(hgt, int(max(ys)) + pad)
    if x0 >= x1 or y0 >= y1:
        return
    sl = (slice(y0, y1), slice(x0, x1))
    Xs, Ys = X[sl], Y[sl]
    u, v = p.local(Xs, Ys)
    bottom = st["laid"] * p.h
    dist = np.minimum(np.minimum(u, p.w - u), np.minimum(v, bottom - v))
    keep = p.tear(u, v)
    cov = np.clip(dist * s + 0.5, 0, 1) * keep

    # the soft shadow its edges throw onto what's under it
    sh_img = Image.fromarray((cov * 255).astype(np.uint8))
    sh_img = sh_img.filter(ImageFilter.GaussianBlur(max(1.0, 0.28 * s)))
    shadow = np.asarray(sh_img, F32) / 255
    off_x, off_y = int(round(-light_dir[0] * 0.25 * s)), int(round(-light_dir[1] * 0.25 * s))
    shadow = np.roll(np.roll(shadow, off_y, axis=0), off_x, axis=1)
    A[sl] *= (1 - 0.3 * shadow * (1 - cov))[..., None]
    if st["laid"] < 1:  # the paper still coming down hangs off the wall and shades it below the edge
        below = smooth(4, 0, v - bottom) * (v > bottom) * (u > -1) * (u < p.w + 1)
        A[sl] *= (1 - 0.35 * below)[..., None]

    tex = p.texture(s)
    th, tw = tex.shape[:2]
    tu = np.clip(u / p.w * tw - 0.5, 0, tw - 1.001)
    tv = np.clip(v / p.h * th - 0.5, 0, th - 1.001)
    ix, iy = tu.astype(np.int32), tv.astype(np.int32)
    fx, fy = (tu - ix)[..., None], (tv - iy)[..., None]
    ix1, iy1 = np.minimum(ix + 1, tw - 1), np.minimum(iy + 1, th - 1)
    col = (tex[iy, ix] * (1 - fx) + tex[iy, ix1] * fx) * (1 - fy) + (tex[iy1, ix] * (1 - fx) + tex[iy1, ix1] * fx) * fy
    col = col * (0.97 + 0.03 * fbm(u, v, 1.6, 2, seed=p.seed + 2))[..., None]

    w_ = st["wet"]
    under = A[sl]
    lum = under.mean(axis=2, keepdims=True)
    see_through = 0.12 * w_
    col = col * (1 - 0.1 * w_) * (1 - see_through + see_through * np.clip(lum / 0.55, 0.4, 1.4))

    # the torn edge shows the paper's white core, in fibres
    if p.torn:
        rim = smooth(0.7, 0.0, (fbm(u, v, 0.7, 4, seed=p.seed + 5) - 0.5) * 3.2 + (p.w - u) + (p.h - v) - 9.5) * keep
        fib = 0.75 + 0.25 * vnoise(u * 9, v * 9, p.seed + 9)
        col = col * (1 - rim[..., None]) + (np.array([0.95, 0.93, 0.9], F32) * fib[..., None]) * rim[..., None]

    # the leading edge, curling off the wall, catches the light
    if st["laid"] < 1:
        curl = smooth(2.4, 0, bottom - v) * (v <= bottom)
        col = col * (1 + 0.25 * curl[..., None])

    # wrinkles that the brush hasn't reached yet
    cu, cv = u - p.w / 2, v - p.h / 2
    reach = math.sqrt((p.w / 2) ** 2 + (p.h / 2) ** 2) * 1.04
    r = np.sqrt(cu * cu + cv * cv) / reach
    amp = smooth(st["flat"] - 0.08, st["flat"] + 0.04, r) if st["flat"] > 0 else np.ones_like(r)
    if st["flat"] >= 0.999:
        amp = amp * 0
    wr = p.wrinkles(u, v) * amp * (1.0 if st["laid"] >= 1 else 1.25)
    follow = 0.12 * (1 - amp)
    newH = H[sl] * follow + 0.75 * (1 - follow) * 0.6 + 0.08 + wr

    c3 = cov[..., None]
    A[sl] = under * (1 - c3) + col * c3
    H[sl] = H[sl] * (1 - cov) + newH * cov
    wet[sl] = wet[sl] * (1 - cov) + (w_ * 0.9) * cov


def lamp_post(C, X, Y, f):
    amb, sun, d, edge, lamp = light(f)
    cx = 118.0
    r = 6.0 + np.where((Y > 38) & (Y < 42), 1.6, 0.0) + np.where(Y > 84, 3.0 + np.clip((Y - 84) * 0.4, 0, 1.5), 0.0)
    t = (X - cx) / r
    m = smooth(1.0, 0.96, np.abs(t)) * (Y < 101)
    if not m.any():
        return
    nz = np.sqrt(np.clip(1 - t * t, 0, 1))
    diff = np.clip(t * d[0] + nz * d[2], 0, 1)
    paint = np.array([0.1, 0.15, 0.13], F32)
    lit_post = smooth(-14, 14, (cx * 0.72 - Y * 0.45) - edge)
    col = paint * (amb * (0.5 + 0.5 * nz)[..., None] * 0.9 + sun * (diff * lit_post)[..., None] * 1.1)
    spec = np.clip(t * d[0] * 0.7 + nz * 0.7, 0, 1) ** 24 * (0.35 + 0.5 * k_sun_of(f))
    col = col + spec[..., None]
    if lamp > 0:
        col = col + np.array([0.9, 0.62, 0.35], F32) * (lamp * 0.25 * np.clip(-t, 0, 1) * smooth(80, -40, Y))[..., None]
    # the ground under it
    C[:] = C * (1 - m[..., None]) + col * m[..., None]


def k_sun_of(f):
    return lerp(0.2, 0.95, ramp(f, 75, 106)) * (1 - ramp(f, 128, 139))


def post_shadow(C, X, Y, f):
    """A soft dark patch on the wall behind the lamp post, and its long shadow when the sun is low"""
    amb, sun, d, edge, lamp = light(f)
    ao = smooth(14, 4, np.abs(X - 118)) * 0.12
    k = k_sun_of(f)
    long_ = smooth(9, 3, np.abs(X - (118 + 34 + (Y - 40) * 0.25))) * k * 0.45 * (Y < GROUND)
    C *= (1 - (ao + long_))[..., None]


# ------------------------------------------------ the bucket, the brush and the hand, drawn as shapes

SKIN = (196, 148, 118)
SLEEVE = (44, 54, 76)
WOOD = (150, 104, 62)


def overlay_shapes(name, f, cam, w, h):
    """An RGBA picture of the bucket, brush, hand and arm for this frame (or None), and its shadow mask"""
    path = brush_path(f)
    show_bucket = bucket_shown(f)
    if not path and not show_bucket:
        return None
    k = 2  # drawn at twice the size, then scaled down, for smooth edges
    s = cam[2] * k
    img = Image.new("RGBA", (w * k, h * k), (0, 0, 0, 0))
    dr = ImageDraw.Draw(img)

    def P(x, y):
        px, py = to_px(cam, x, y)
        return (px * k, py * k)

    def bucket(front_only=False):
        tl, tr, bl, br = P(30, 72), P(56, 72), P(32, 101), P(54, 101)
        rim_h = 3.2 * s
        if not front_only:
            dr.ellipse([tl[0], tl[1] - rim_h / 2, tr[0], tr[1] + rim_h / 2], fill=(214, 214, 210, 255))
            dr.ellipse([tl[0] + 0.9 * s, tl[1] - rim_h / 2 + 0.6 * s, tr[0] - 0.9 * s, tr[1] + rim_h / 2 - 0.6 * s], fill=(176, 166, 140, 255))
        dr.polygon([tl, tr, br, bl], fill=(222, 223, 219, 255))
        dr.ellipse([bl[0], bl[1] - 1.4 * s, br[0], br[1] + 1.4 * s], fill=(222, 223, 219, 255))
        dr.chord([tl[0], tl[1] - rim_h / 2, tr[0], tr[1] + rim_h / 2], 0, 180, fill=(236, 236, 232, 255))
        for i, dx in enumerate((35, 41, 49)):  # drips of paste down the side
            a = P(dx, 72.5)
            dr.rounded_rectangle([a[0], a[1], a[0] + 0.9 * s, a[1] + (5 + i * 3) * s], radius=0.45 * s, fill=(205, 198, 176, 255))
        dr.arc([tl[0] + 2 * s, tl[1] - 9 * s, tr[0] - 2 * s, tr[1] + 4 * s], 200, 340, fill=(120, 120, 118, 255), width=max(1, int(0.5 * s)))

    in_bucket = bool(path and path[3])
    if show_bucket:
        bucket()

    if path:
        bx, by, (mx, my), _ = path
        n = math.hypot(mx, my) or 1
        mx, my = mx / n, my / n
        ang = math.atan2(my, mx) - math.pi / 2  # the stock lies across the way it moves

        def R(lx, ly):
            x = bx + lx * math.cos(ang) - ly * math.sin(ang)
            y = by + lx * math.sin(ang) + ly * math.cos(ang)
            return P(x, y)

        def quad(x0, y0, x1, y1):
            return [R(x0, y0), R(x1, y0), R(x1, y1), R(x0, y1)]

        # bristles trail behind the stroke; then the ferrule, the stock and the handle
        dr.polygon(quad(-9.2, -5.5, 9.2, 0.2), fill=(214, 198, 160, 255))
        for i in range(-9, 10):
            a, b = R(i * 0.95, -5.6), R(i * 0.95 + 0.3, -1)
            dr.line([a, b], fill=(176, 158, 120, 255), width=max(1, int(0.18 * s)))
        dr.polygon(quad(-9.4, -6.0, 9.4, -4.6), fill=(150, 140, 112, 255))
        dr.polygon(quad(-9.6, 0, 9.6, 1.0), fill=(170, 172, 176, 255))
        dr.polygon(quad(-9.8, 1.0, 9.8, 4.2), fill=WOOD + (255,))
        dr.line([R(-9.4, 2.4), R(9.4, 2.4)], fill=(124, 84, 48, 255), width=max(1, int(0.2 * s)))
        hx, hy = 1.0, 6.0  # where the hand holds the handle (brush coordinates)
        dr.polygon(quad(-1.4, 4.0, 1.4, 12.5), fill=(140, 96, 58, 255))

        if in_bucket and show_bucket:  # the brush head is down in the paste, behind the front of the bucket
            bucket(front_only=True)

        # the arm comes up from below the picture, a little from the right, wider as it comes nearer
        wx, wy = R(hx + 3.5, hy + 6.5)
        dx, dy = 0.42, 1.0
        L = math.hypot(dx, dy)
        dx, dy = dx / L, dy / L
        reach = (h * k - wy) / dy + 60 * k
        ex, ey = wx + dx * reach, wy + dy * reach
        nx, ny = -dy, dx
        w0, w1 = 4.2 * s, 9.5 * s

        def band(t0, t1, a0, a1, colour):
            p0 = (wx + dx * reach * t0, wy + dy * reach * t0)
            p1 = (wx + dx * reach * t1, wy + dy * reach * t1)
            dr.polygon([(p0[0] + nx * a0, p0[1] + ny * a0), (p1[0] + nx * a1, p1[1] + ny * a1), (p1[0] - nx * a1, p1[1] - ny * a1), (p0[0] - nx * a0, p0[1] - ny * a0)], fill=colour + (255,))

        cuff = min(0.45, 22 * s / reach)
        band(0, cuff + 0.02, w0, lerp(w0, w1, cuff + 0.02), SKIN)
        band(cuff, 1, lerp(w0, w1, cuff) * 1.25, w1 * 1.3, SLEEVE)
        c0 = (wx + dx * reach * cuff, wy + dy * reach * cuff)
        cw = lerp(w0, w1, cuff) * 1.25
        dr.line([(c0[0] + nx * cw, c0[1] + ny * cw), (c0[0] - nx * cw, c0[1] - ny * cw)], fill=(30, 36, 52, 255), width=max(1, int(0.7 * s)))

        # the hand: palm over the handle, fingers wrapped round it, thumb along the side
        def blob(lx, ly, rx, ry, colour):
            pts = [R(lx + rx * math.cos(t), ly + ry * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 28)]
            dr.polygon(pts, fill=colour + (255,))

        blob(hx + 1.2, hy + 3.2, 4.6, 4.4, SKIN)
        for i, fx_ in enumerate((-2.6, -0.9, 0.8, 2.4)):
            blob(hx + fx_, hy - 0.6 + abs(fx_) * 0.15, 0.95, 1.9, (186, 138, 108))
            blob(hx + fx_, hy - 1.8 + abs(fx_) * 0.15, 0.8, 0.8, (206, 160, 132))
        blob(hx + 4.6, hy + 1.4, 1.1, 2.9, (190, 142, 112))
        for fx_ in (-2.2, -0.4, 1.4):
            a, b = R(hx + fx_ - 0.2, hy + 1.0), R(hx + fx_ + 0.6, hy + 2.6)
            dr.line([a, b], fill=(170, 122, 96, 255), width=max(1, int(0.22 * s)))

    img = img.resize((w, h), Image.LANCZOS)
    return img


def composite_overlay(C, img, f, cam):
    if img is None:
        return C
    amb, sun, d, edge, lamp = light(f)
    rgba = np.asarray(img, F32) / 255
    a = rgba[..., 3]
    # its shadow on the wall, soft because the hand is a few centimetres off it
    s = cam[2]
    sh = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(max(1.5, 1.6 * s)))
    sh = np.asarray(sh, F32) / 255
    ox, oy = int(round(-d[0] * 3.0 * s + 0.6 * s)), int(round(-d[1] * 3.0 * s + 1.2 * s))
    sh = np.roll(np.roll(sh, oy, axis=0), ox, axis=1)
    C = C * (1 - 0.42 * sh * (1 - a))[..., None]
    # lit like everything else: top-left brighter, the far side darker
    hh, ww = a.shape
    yy, xx = np.mgrid[0:hh, 0:ww].astype(F32)
    soft = 0.9 + 0.1 * (vnoise(xx / (2.5 * s), yy / (2.5 * s), 77) - 0.5)
    tint = (amb * 0.75 + sun * 0.55 + 0.05)[None, None, :] * soft[..., None]
    if lamp > 0:
        tint = tint + np.array([0.9, 0.6, 0.32], F32) * lamp * 0.35
    col = rgba[..., :3] * tint
    return C * (1 - a[..., None]) + col * a[..., None]


def grade(C, f):
    h, w = C.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(F32)
    r2 = ((xx / w - 0.5) ** 2 + (yy / h - 0.5) ** 2) * 2
    C = C * (1 - 0.2 * r2)[..., None]
    C = C / (1 + 0.12 * C)  # a soft shoulder, so the lit paper never clips flat
    C = np.clip(C * 1.1, 0, 1)
    return (C ** (1 / 1.04) * 255 + 0.5).astype(np.uint8)


_cache = {}


def render(name, f, cam=None, size=None):
    w, h = size or (SETS[name]["w"], SETS[name]["h"])
    cam = cam or camera(name, f)
    key = (cam, w, h)
    if key not in _cache:
        if len(_cache) > 2:
            _cache.clear()
        X, Y = grid(cam, w, h)
        _cache[key] = (X, Y) + wall(X, Y)
    X, Y, A0, H0, W0 = _cache[key]
    A, H, wet = A0.copy(), H0.copy(), W0.copy()
    _, _, d, _, _ = light(f)
    paste_on_wall(A, H, wet, X, Y, f)
    for p in POSTERS:
        st = poster_state(p, f)
        if st:
            paste_poster(A, H, wet, X, Y, cam, p, st, f, d)
    C = shade(A, H, wet, X, Y, cam[2], f)
    post_shadow(C, X, Y, f)
    lamp_post(C, X, Y, f)
    C = composite_overlay(C, overlay_shapes(name, f, cam, w, h), f, cam)
    return Image.fromarray(grade(C, f))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", choices=list(SETS))
    ap.add_argument("--frames", help="comma-separated, 1-based")
    ap.add_argument("--quality", type=int, default=58)
    ap.add_argument("--no-studio", action="store_true")
    args = ap.parse_args()
    frames = [int(x) for x in args.frames.split(",")] if args.frames else list(range(1, N + 1))
    for name in [args.only] if args.only else list(SETS):
        os.makedirs(os.path.join(OUT, name), exist_ok=True)
        total = 0
        for f in frames:
            im = render(name, f)
            path = os.path.join(OUT, name, f"frame_{f:04d}.webp")
            im.save(path, "WEBP", quality=args.quality, method=6)
            total += os.path.getsize(path)
            print(f"{name} {f:04d} {os.path.getsize(path) // 1024} KB", flush=True)
        print(f"{name}: {len(frames)} frames, {total / 1e6:.1f} MB")
    if not args.no_studio and not args.frames:
        studio()


def studio():
    """Stand-ins for the two studio photos: close-ups of the hands at work on the wall, 1200 × 1500"""
    out = os.path.join(ROOT, "public", "studio")
    os.makedirs(out, exist_ok=True)
    for who, f, centre, s in (("mira", 63, None, 20.0), ("sam", 22, (46.0, 70.0), 18.0)):
        if centre is None:
            bx, by, _, _ = brush_path(f)
            centre = (bx + 5, by + 8)
        w, h = 1200, 1500
        cam = (centre[0] - w / (2 * s), centre[1] - h / (2 * s), s)
        im = render("port", f, cam=cam, size=(w, h))
        im.save(os.path.join(out, f"{who}.webp"), "WEBP", quality=78, method=6)
        print(f"public/studio/{who}.webp")


if __name__ == "__main__":
    main()
