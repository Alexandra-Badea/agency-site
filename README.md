# Nova

The website of Nova, two people in a Hackney mews who make posters, identities and websites. Near-black, one acid lime accent, heavy type, and an opening that's a single brick wall where posters get pasted up as you scroll. Built with Next.js, Tailwind CSS, GSAP, Lenis and Sanity.

**Live:** [nova.pagesbyalexa.com](https://nova.pagesbyalexa.com/) (until the domain is set up: [agency-site-nu-lyart.vercel.app](https://agency-site-nu-lyart.vercel.app/))

![The poster wall at dusk, with the newest project on top](docs/hero.webp)

> Nova and its clients are a portfolio piece by Alexandra Badea · [Pages by Alexa](https://pagesbyalexa.com), and labelled as one there. The site itself reads as the studio's own; it asks search engines not to index it, and the contact form delivers real messages.

## What's on the site

- **The poster wall.** One wall in one street, filmed from one spot, played as you scroll: brushed with paste, then three projects' posters and a stranger's gig flyer pasted over each other while the day goes from morning to dusk. The last poster pasted is the newest project, and it links to the case study. It's a film of still frames drawn on a canvas, scrubbed by GSAP ScrollTrigger with Lenis smoothing the scroll; wide screens and upright phones each load their own frames. With motion turned off it's the finished wall, standing still. The frames are drawn stand-ins until the real footage arrives; the shot list is [docs/poster-wall-frames.md](docs/poster-wall-frames.md).
- **Three projects**, each told the same way: the problem in one sentence, what was made, and the result, or "Nothing to report yet." A page for each at `/work/[slug]` with the proofs (the poster in three colourways) and the next project.
- **Offcuts.** The code-drawn risograph posters, in a pile that shuffles, labelled as experiments rather than client work.
- **The studio** (two people, their hands at work, the address and hours), **prices** (from £600, £4,000 and £6,000), and a contact form that sends a real email, with a confirmation once it has.
- **Details:** a lime cursor that turns into a "View" disc over the work, film grain over everything, a button that pulls towards the mouse, and a 404 that flickers like a sign about to go out.

![The work](docs/work.webp)

![A case study](docs/case-study.webp)

![On a phone: the bare wall, and the wall at dusk](docs/phone.webp)

## Design

Near-black with warm bone text and one accent, acid lime, kept for what you can click or should notice. Headings are in Archivo Black, everything you read is in Instrument Sans, and the posters use Archivo at whatever width makes each name fill its poster.

The posters are drawn in code as two-colour risograph prints: halftone dots, inks that multiply where they overlap, and the second ink a hair out of register. Every project has its own inks and its own colour behind its work. `pnpm poster-art` prints the wall's four posters from the same code as flat PNGs (`docs/poster-wall/`), and `pnpm wall-frames` draws the stand-in frames from those.

Scroll effects below the wall use the browser's own scroll-driven animations, so they cost nothing in JavaScript; browsers without them simply show everything in place. The cursor only appears with a mouse.

## Content and Sanity

Everything on the site can be edited in Sanity Studio at `/studio`. The site also carries its own copy of all the content (`lib/content.ts`), so it works before Sanity is connected, and if a section is empty or Sanity can't be reached, that section falls back to the built-in copy.

- **Opening** and **Studio** are single documents, so there's exactly one of each. The studio has the two people (with a photo each), the address, phone and hours.
- **Case studies** and **Prices** are lists, sorted by their order field. A case study needs a web address (slug), a headline, the problem and what was made before it shows up; only the first three show. The result is optional and should be honest: no made-up numbers.
- Each case study chooses its poster (glow, moon, rays, stripes or wheels), its two inks and the words printed on it. Uploading a cover image replaces the drawn poster.
- The poster wall's posters are part of its frames, so they're fixed in `lib/content.ts` (`wallPosters`), not in Sanity, and so are the offcuts.
- Pages refresh from Sanity at most once a minute.

**After the two-person rework**, run `pnpm seed --replace` once. Until then the site skips the old agency's documents (they don't have the new fields) and shows the built-in content.

To fill a new or empty Sanity project with the built-in content:

```bash
cp .env.example .env.local   # then fill in the Sanity values and a write token
pnpm seed --dry-run          # shows what it will write
pnpm seed                    # writes it; running it again just updates the same documents
pnpm seed --replace          # also deletes older documents of these types, including drafts
```

The write token comes from [sanity.io/manage](https://www.sanity.io/manage) → your project → API → Tokens, with Editor rights. It's only needed for the seed script, never on Vercel. For the studio to work on a deployed site, add the site's address under API → CORS origins, with credentials allowed.

## The contact form

The form is checked in the browser and again on the server. Bots are turned away by a hidden field and by how fast the form is sent; they get a polite "thanks" and nothing is sent. Repeated sending from one address is slowed down.

Messages are sent through [Resend](https://resend.com) as a branded email, with Reply-To set to the sender, so answering is one click. Without the environment variables below, the form says plainly that nothing was sent.

## Environment variables

All are optional. See `.env.example`.

| Variable | What it's for |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Connect Sanity. Without them the site uses its built-in content. |
| `SANITY_API_WRITE_TOKEN` | Only for `pnpm seed`. |
| `RESEND_API_KEY` | Sends the contact form. |
| `CONTACT_TO` | Where enquiries go. Comma-separate several. |
| `CONTACT_FROM` | The sender. Defaults to `Nova <onboarding@resend.dev>`, which Resend only lets you send to your own account's email. With a verified domain, use your own address. |
| `NEXT_PUBLIC_SITE_URL` | The address used in social previews, `https://nova.pagesbyalexa.com` once the domain is set up. Vercel's production address is used if it's not set. |

## Checked

In headless Chromium against a production build (31 Dec 2026):

- The poster wall draws from its first frame, plays through all six shots as you scroll, and the counter follows them. A computer downloads the 144 landscape frames, a phone held upright 73 portrait ones and no landscape ones. Clicking the last poster opens the Kiln Street Cinema case study. The frames are served with a 30-day cache.
- Widths 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560, and a phone on its side, on the home page, a case study and the not-found page: no sideways scrolling, the newest poster's link always on the screen, and the words beside the wall never reaching the posters.
- With motion turned off: no film and no smooth scroll, just the finished wall at dusk with the headline and the newest project. Without script: the first frame, the headline and the newest project.
- The menu links land each section just under the header, with the smooth scroll running.
- The contact form: without an inbox configured it says nothing was sent; when the inbox accepts the message it shows "Thanks, Ada. It's in our inbox…". No script errors on the way.
- `pnpm lint`, `pnpm typecheck` and `pnpm build` pass.

Not checked yet: Lighthouse, and real phones (Safari's address bar in particular, which the wall's height is set up for with `lvh` and `svh`).

## Run it

You need Node 20 or newer (22.18 or newer for `pnpm seed`) and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript, without building |
| `pnpm seed` | Loads the built-in content into Sanity |
| `pnpm poster-art` | Draws the poster wall's four posters as PNGs (needs `pnpm exec playwright install chromium` once) |
| `pnpm wall-frames` | Draws the poster wall's stand-in frames and studio photos (Python 3 with Pillow and numpy) |

To deploy, import the repository on [vercel.com/new](https://vercel.com/new) and add whichever environment variables you need.

## Where things are

```
app/
  page.tsx                the home page
  work/[slug]/page.tsx    case study pages
  api/contact/route.ts    sends the contact form
  components/             sections, the poster wall, the posters, the offcuts pile, the cursor
  studio/                 Sanity Studio at /studio
  fonts/                  Archivo Black, Instrument Sans, Archivo and their licence
lib/
  content.ts              the built-in content
  data.ts                 reads Sanity, falls back to the built-in content
  contact.ts              the form's checks, shared by browser and server
sanity/                   schemas, queries and the studio's structure
scripts/seed-sanity.mjs   loads the built-in content into Sanity
scripts/poster-wall/      the wall's poster art and stand-in frames
public/wall/              the wall's frames (land/ and port/)
public/studio/            the two studio photos
docs/poster-wall-frames.md  the shot list for the real footage
```

## Licence

Archivo Black, Instrument Sans and Archivo are under the SIL Open Font License; see `app/fonts/OFL.txt`.
