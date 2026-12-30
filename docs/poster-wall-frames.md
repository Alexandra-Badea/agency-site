# Poster wall: shot list and frames

The opening of the Nova site is one wall in one street, filmed from one spot. As the visitor scrolls, posters are pasted up over each other and the day passes from morning to dusk. The page draws still frames on a canvas: `frame = progress × (frames − 1)`, scrubbed by GSAP ScrollTrigger with Lenis, like De Laatste Friet.

## Delivery

| | Landscape | Portrait (phones held upright) |
|---|---|---|
| Folder | `public/wall/land/` | `public/wall/port/` |
| Size | 1600 × 900 | 810 × 1440 |
| Frames | 144 | 144 |
| Names | `frame_0001.webp` … `frame_0144.webp` | same |

- WebP, quality 80, sRGB, every frame exported (no dropped or doubled frames). Aim for under 120 KB per frame.
- Shoot or generate at 24 fps; 144 frames is 6 seconds of footage. Longer clips are fine: send them as MP4 and I'll pick the frames.
- Portrait is its own framing of the same wall, not a crop of landscape: the posters stay big on a phone.
- Locked-off camera, no shake, no zoom, except shot 5 (see below). The wall, the lamp and the edge of the pavement stay in exactly the same place in every frame of shots 1–4 and 6.
- No text, logos or watermarks drawn by the generator. Poster faces are composited from the flat artwork (see "Posters"), because generated lettering comes out garbled.
- Each shot's first frame must match the previous shot's last frame. Generate the six key stills first, then make each clip from its key still to the next one (image-to-video, start and end frame).

## The wall

A London brick wall on a side street: yellow London stock bricks, soot-darkened, with grey lime mortar. Ghosts of old paste and paper scraps at the edges. A cast-iron street lamp at the right edge of frame (left of frame in portrait is fine too, but keep it the same in every shot). Pavement just visible at the bottom. Overcast, soft light in the morning; warm low sun in the afternoon; blue dusk with the lamp lit at the end.

Paper: matt uncoated poster paper, 50×70 cm, slightly translucent when wet with wheatpaste, wrinkles that relax as it's smoothed, slight sheen of paste on top.

## Key stills (reference images for the generator)

| File | Matches frame | What it shows |
|---|---|---|
| `key_01_bare-wall.png` | 0001 | The bare wall, morning, nothing pasted. |
| `key_02_paste-brush.png` | 0041 | A wide paste brush mid-sweep, the wall wet and shining in a 60×80 cm patch, the bucket on the pavement. |
| `key_03_poster-smoothing.png` | 0074 | The Low Tide poster on the wall, a hand with the brush smoothing the last wrinkle at the bottom right. |
| `key_04_layers-building.png` | 0106 | Three layers: Low Tide, Spoke & Mend over its left half, a stranger's gig flyer over one corner. Afternoon light. |
| `key_05_torn-corner.png` | 0118 | Close-up on a torn corner: paper fibres, two older layers and brick showing underneath. |
| `key_06_wall-dusk.png` | 0144 | The full wall at dusk, the lamp lit, Kiln Street Cinema pasted on top, centred. |

Each key still in both sizes (1600 × 900 and 810 × 1440), PNG.

## Shots

Scroll percentages are of the whole 500vh section. Frames run from 0% to 88%; the last 12% holds frame 0144 while "Newest: Kiln Street Cinema →" comes in.

### Shot 1: bare wall (scroll 0–12%, frames 0001–0020)
Morning. The wall alone. Almost nothing moves: a little light drift, a leaf's shadow at most. The headline sits over this: "We make posters, identities and websites for people with something to say."
Files: `frame_0001.webp` – `frame_0020.webp`. Starts on `key_01`.

### Shot 2: paste brush (12–25%, frames 0021–0041)
A hand dips a wide wallpaper brush into a paste bucket on the pavement, lifts it dripping, and sweeps paste onto the wall in three broad strokes. The patch goes dark and shiny. The hand and brush leave frame at the end of the shot or rest at the edge.
Files: `frame_0021.webp` – `frame_0041.webp`. Ends on `key_02`.

### Shot 3: poster smoothing (25–45%, frames 0042–0074)
The Low Tide poster is laid onto the wet patch, top edge first, buckled and wrinkled. The hand brushes it flat from the centre outwards; wrinkles flatten and the paper darkens where the paste soaks through. One last stroke over the top. Line on screen: "Two of us. No account managers."
Files: `frame_0042.webp` – `frame_0074.webp`. Ends on `key_03`.

### Shot 4: layers building (45–65%, frames 0075–0106)
Time passes faster: the hand comes back twice. Spoke & Mend is pasted overlapping the left half of Low Tide; then a stranger's gig flyer (not ours, black on fluorescent pink) goes over the top-right corner. The light warms from morning grey to low afternoon sun crossing the bricks from the left.
Files: `frame_0075.webp` – `frame_0106.webp`. Ends on `key_04`.

### Shot 5: torn corner (65–78%, frames 0107–0128)
The only camera move. Push in on the bottom-right corner of the gig flyer (frames 0107–0118), which has peeled and torn, showing fibres, Low Tide's edge and brick beneath. Hold briefly, then pull back out to the exact wide framing of shot 4 (frames 0119–0128). The flyer's torn corner stays torn from here on. Line on screen: "Posters from £600."
Files: `frame_0107.webp` – `frame_0128.webp`. Frame 0118 is `key_05`; frame 0128 matches the wide framing.

### Shot 6: the wall at dusk (78–88%, frames 0129–0144; held to 100%)
The hand pastes Kiln Street Cinema on top, centred, and smooths it in a few quick strokes while the light drops to blue dusk. The street lamp flickers on; its light falls warm across the new poster. The last frame is still: no hand, nothing moving.
Files: `frame_0129.webp` – `frame_0144.webp`. Ends on `key_06`.

On frame 0144 the Kiln Street poster has to sit inside this box, because it's the link to the case study:

| | Box (x, y, width, height in pixels) |
|---|---|
| Landscape | 620, 180, 360, 510 |
| Portrait | 205, 390, 400, 566 |

## Posters

The four poster faces come from the site's own artwork, sent as flat PNGs at 2000 × 2828 (A-series ratio). They're composited onto the paper in each frame, with the paper's wrinkles and paste sheen over them:

| File | Poster |
|---|---|
| `poster_low-tide.png` | Low Tide Records, the stripes cover drawn from tempo and key |
| `poster_spoke-and-mend.png` | Spoke & Mend, the wheels poster |
| `poster_gig-flyer.png` | Someone else's gig flyer, black on fluorescent pink |
| `poster_kiln-street.png` | Kiln Street Cinema, this week's two-ink programme poster |

## Before the real frames arrive

The page is built with drawn stand-in frames under exactly these names and counts. New frames replace them file for file; if the count changes, `FRAMES` in the wall component changes with it and the cache version goes up, because frames are cached for 30 days.
