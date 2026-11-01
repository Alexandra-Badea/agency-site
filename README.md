# Nova Studio

The website of Nova, a design studio in Berlin that makes identities, campaigns and websites for independents: near-black, one acid lime accent, heavy type and a lot of movement. Built with Next.js, Tailwind CSS and Sanity.

**Live:** [agency-site-nu-lyart.vercel.app](https://agency-site-nu-lyart.vercel.app/)

![The opening of the page](docs/hero.webp)

> Nova Studio is a made-up studio, and so are its clients. The site is real: the contact form delivers messages, and the footer, every case study and the contact form all say the studio is made up. The site also asks search engines not to index it.
>
> Designed and built by Alexandra Badea · [Pages by Alexa](https://pagesbyalexa.com)

## What's on the site

- **An opening that moves.** The headline rises in word by word. Beside it the clients' posters sit in a pile that shuffles every few seconds; it pauses when you point at it, has pause and next buttons, and stays still for anyone who has turned motion off. A badge's ring of text turns as you scroll.
- **The work, photographed.** Each case study's cover lays its posters out over the client's own colour. Point at one and the posters spread, lift and tilt towards the mouse in 3D.
- **A page for every case study** at `/work/[slug]`: the brief, what the studio did, what changed, the results in big lime numbers, the poster series, and the next project.
- **Services** as an accordion, **the studio** with a statement that lights up as you read down, **the process** with a line that draws itself across the steps, and a contact form that sends a real email.
- **Details:** a lime cursor that turns into a "View" disc over the work, words in the background that drift as you scroll, film grain over everything, a button that pulls towards the mouse, a live Berlin clock in the footer, and a 404 that flickers like a sign about to go out.

![The work](docs/work.webp)

![A case study](docs/case-study.webp)

![On a phone](docs/phone.webp)

## Design

Near-black with warm bone text and one accent, acid lime, kept for what you can click or should notice. Headings are in Archivo Black, everything you read is in Instrument Sans, and the client posters use Archivo at whatever width makes each name fill its poster.

The posters are drawn in code as two-colour risograph prints: halftone dots, inks that multiply where they overlap, and the second ink a hair out of register. Every client has its own inks and its own colour behind its work.

Scroll effects use the browser's own scroll-driven animations, so they cost nothing in JavaScript; browsers without them simply show everything in place. The cursor only appears with a mouse.

## Content and Sanity

Everything on the site can be edited in Sanity Studio at `/studio`. The site also carries its own copy of all the content (`lib/content.ts`), so it works before Sanity is connected, and if a section is empty or Sanity can't be reached, that section falls back to the built-in copy.

- **Opening** and **Studio** are single documents, so there's exactly one of each.
- **Case studies**, **Services** and **Process** are lists, sorted by their order field. A case study needs a web address (slug), a headline and a summary before it shows up.
- Each case study chooses its poster (glow, moon, rays, stripes or wheels), its two inks and the words printed on it. Uploading a cover image replaces the drawn poster.
- Pages refresh from Sanity at most once a minute.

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
| `CONTACT_FROM` | The sender. Defaults to `onboarding@resend.dev`, which Resend only lets you send to your own account's email. With a verified domain, use your own address. |
| `NEXT_PUBLIC_SITE_URL` | The address used in social previews. Vercel's production address is used if it's not set. |

## Checked

- Every width from 320px to 2560px on the home page, all five case studies, the not-found page and the studio note, plus 18 real device sizes with phones held either way: no sideways scrolling, clipped text or phones zooming out. Past 1920px the page scales up, so big monitors see the same composition as a laptop.
- Lighthouse on desktop: 100 for performance, accessibility and best practices on the case studies, and 92 to 100 for performance on the home page. On a phone: accessibility and best practices 100, performance around 90 on the home page and 90 to 95 on the case studies. The opening doesn't jump while fonts load. SEO scores lower on purpose, because the site asks search engines not to index a made-up studio.
- Keyboard focus is always visible, colours pass contrast for their text sizes, the accordion and menus work from the keyboard, form errors are announced and focus the first field to fix, and everything works with motion turned off.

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

To deploy, import the repository on [vercel.com/new](https://vercel.com/new) and add whichever environment variables you need.

## Where things are

```
app/
  page.tsx                the home page
  work/[slug]/page.tsx    case study pages
  api/contact/route.ts    sends the contact form
  components/             sections, the posters, the shuffling pile, the cursor
  studio/                 Sanity Studio at /studio
  fonts/                  Archivo Black, Instrument Sans, Archivo and their licence
lib/
  content.ts              the built-in content
  data.ts                 reads Sanity, falls back to the built-in content
  contact.ts              the form's checks, shared by browser and server
sanity/                   schemas, queries and the studio's structure
scripts/seed-sanity.mjs   loads the built-in content into Sanity
```

## Licence

Archivo Black, Instrument Sans and Archivo are under the SIL Open Font License; see `app/fonts/OFL.txt`.
