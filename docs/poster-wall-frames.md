# Poster wall: shot list and frames

The opening of the Nova site is one wall in one street, filmed from one spot. As the visitor scrolls, posters are pasted up over each other and the day passes from morning to dusk. The page draws still frames on a canvas: `frame = progress × (frames − 1)`, scrubbed by GSAP ScrollTrigger with Lenis, like De Laatste Friet. The code is `app/components/PosterWall.tsx`.

The frames in the folders now are drawn stand-ins (see the end of this page). Real footage replaces them file for file.

## Delivery

| | Landscape | Portrait (phones held upright) |
|---|---|---|
| Folder | `public/wall/land/` | `public/wall/port/` |
| Size | 1600 × 900 | 810 × 1440 |
| Frames | 144 | 144 |
| Names | `frame_0001.webp` … `frame_0144.webp` | same |

- WebP, sRGB, every frame exported (no dropped or doubled frames). Aim for under 70 KB per frame: a computer downloads all 144 landscape frames, a phone every other portrait frame (73).
- Shoot or generate at 24 fps; 144 frames is 6 seconds of footage. Longer clips are fine: send them as MP4 and I'll pick the frames.
- Portrait is its own framing of the same wall, not a crop of landscape: the posters stay big on a phone.
- Locked-off camera, no shake, no zoom, except shot 5 (see below). The wall, the lamp and the edge of the pavement stay in exactly the same place in every frame of shots 1–4 and 6.
- No text, logos or watermarks drawn by the generator. Poster faces are composited from the flat artwork (see "Posters"), because generated lettering comes out garbled.
- Each shot's first frame must match the previous shot's last frame. Generate the six key stills first, then make each clip from its key still to the next one (image-to-video, start and end frame).

## The wall

A London brick wall on a side street: yellow London stock bricks, soot-darkened, with grey lime mortar. Ghosts of old paste and paper scraps at the edges. A cast-iron street lamp near the right edge of the landscape frame, about 45 cm right of the posters; the portrait frame is narrower and leaves it just out of shot, but its light still falls from the top right. Pavement just visible at the bottom (a thin strip in landscape, the bottom fifth in portrait, where the page puts its words). Overcast, soft light in the morning; warm low sun in the afternoon; blue dusk with the lamp lit at the end.

Paper: matt uncoated poster paper, 50×70 cm, slightly translucent when wet with wheatpaste, wrinkles that relax as it's smoothed, slight sheen of paste on top.

## Key stills (reference images for the generator)

| File | Matches frame | What it shows |
|---|---|---|
| `key_01_bare-wall.png` | 0001 | The bare wall, morning, nothing pasted. |
| `key_02_paste-brush.png` | 0041 | A wide paste brush mid-sweep, the wall wet and shining in a 60×80 cm patch, the bucket on the pavement. |
| `key_03_poster-smoothing.png` | 0074 | The Slack Water poster on the wall, a hand with the brush smoothing the last wrinkle at the bottom right. |
| `key_04_layers-building.png` | 0106 | Three layers: Slack Water, Spoke & Mend over its left half, a stranger's gig flyer over one corner. Afternoon light. |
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
The Slack Water poster is laid onto the wet patch, top edge first, buckled and wrinkled. The hand brushes it flat from the centre outwards; wrinkles flatten and the paper darkens where the paste soaks through. One last stroke over the top. Line on screen: "Two of us. No account managers."
Files: `frame_0042.webp` – `frame_0074.webp`. Ends on `key_03`.

### Shot 4: layers building (45–65%, frames 0075–0106)
Time passes faster: the hand comes back twice. Spoke & Mend is pasted overlapping the left half of Slack Water; then a stranger's gig flyer (not ours, black on fluorescent pink) goes over the top-right corner. The light warms from morning grey to low afternoon sun crossing the bricks from the left.
Files: `frame_0075.webp` – `frame_0106.webp`. Ends on `key_04`.

### Shot 5: torn corner (65–78%, frames 0107–0128)
The only camera move. Push in on the bottom-right corner of the gig flyer (frames 0107–0118), which has peeled and torn, showing fibres, Slack Water's edge and brick beneath. Hold briefly, then pull back out to the exact wide framing of shot 4 (frames 0119–0128). The flyer's torn corner stays torn from here on. Line on screen: "Posters from £600."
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

The four poster faces come from the site's own artwork, as flat PNGs at 2000 × 2830 (50 × 70.7 cm paper) in `docs/poster-wall/`. `pnpm poster-art` draws them again from the code (`scripts/poster-wall/posters.tsx`). They're composited onto the paper in each frame, with the paper's wrinkles and paste sheen over them:

| File | Poster |
|---|---|
| `poster_slack-water-records.png` | Slack Water Records, the stripes cover drawn from tempo and key |
| `poster_spoke-and-mend.png` | Spoke & Mend, the wheels poster |
| `poster_gig-flyer.png` | Someone else's gig flyer, black on fluorescent pink |
| `poster_kiln-street-cinema.png` | Kiln Street Cinema, this week's two-ink programme poster |

## The stand-ins

Until the footage arrives, `pnpm wall-frames` (`scripts/poster-wall/standins.py`, Python with Pillow and numpy) draws every frame from the same plan: a procedural brick wall measured in centimetres, the four poster PNGs pasted with wet paper, wrinkles that the brush flattens from the middle out, brick showing faintly through damp paper, the light moving from morning to dusk and the lamp coming on. The hand, brush and bucket are flat drawn shapes, so they read as an illustration, not a photo. About 10 MB for the landscape set and 7 MB for the portrait set.

When real frames arrive, they replace these file for file. If the count changes, `FRAMES` (and `SCENES`, if the shots change length) in `PosterWall.tsx` change with it, and `V` goes up, because the frames are cached for 30 days. If the newest poster lands somewhere else, its box in `FRAMES` changes too.

## Studio photos

The studio section has one photo each of Mira's and Sam's hands at work, 1200 × 1500 (4:5), in `public/studio/`. The ones there now are crops of the stand-in frames: Mira brushing the Slack Water poster flat (`mira.webp`), Sam loading the brush from the bucket (`sam.webp`). Real photos go in under the same names, or are uploaded in Sanity on each person.
