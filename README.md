# Nova Studio

The website of Nova, a design studio in Berlin that makes identities, campaigns and websites for independents. Every project starts with a poster printed in two inks on the studio's risograph, and the whole site is designed like one. Built with Next.js, Tailwind CSS and Sanity.

![The opening of the page](docs/hero.webp)

> Nova Studio is a made-up studio, and so are its clients. The site is real: the contact form delivers messages, and every page says the studio is made up. The site also asks search engines not to index it.
>
> Designed and built by Alexandra Badea · [Pages by Alexa](https://pagesbyalexa.com)

## What's on the site

- **A printed headline.** The opening line is printed in three passes, pink, yellow and black, that start out of register and settle into place. It's CSS only, so it plays even before any script has loaded.
- **Five case studies, five posters.** Each client has a two-colour poster drawn in code: halftone dots, inks that multiply where they overlap, and the second ink a hair out of register. Point at a card and the inks slide apart. The client's name is fitted to the poster's width by changing the width of the font, not by stretching the letters.
- **A page for every case study** at `/work/[slug]`: the brief, what the studio did, what changed, the numbers, and the next project.
- **Services, the studio, how a project runs,** and a contact form that sends a real email.
- **A not-found page** where the 404 keeps slipping in and out of register, like a sheet caught in the rollers.

![The work](docs/work.webp)

![A case study](docs/case-study.webp)

![On a phone](docs/phone.webp)

## Design

Three risograph inks on off-white paper: fluorescent pink, yellow and black. Where pink and yellow overlap they make red-orange, the way they do on a real riso, and the flood-colour sections carry the same uneven ink texture as the posters.

There is one typeface, Archivo, used at both ends of its width range: squeezed narrow and heavy for headlines, stretched wide for small labels, and normal for reading. Service titles stretch out when you point at them.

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
- Lighthouse on a phone: performance 96 to 98, accessibility 100, best practices 100. On desktop: 100 for all three. SEO scores lower on purpose, because the site asks search engines not to index a made-up studio.
- Keyboard focus is always visible, colours pass contrast for their text sizes, form errors are announced and focus the first field to fix, and everything works with motion turned off.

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
  components/             sections, the posters and the printed headline
  studio/                 Sanity Studio at /studio
  fonts/                  Archivo and its licence
lib/
  content.ts              the built-in content
  data.ts                 reads Sanity, falls back to the built-in content
  contact.ts              the form's checks, shared by browser and server
sanity/                   schemas, queries and the studio's structure
scripts/seed-sanity.mjs   loads the built-in content into Sanity
```

## Licence

Archivo is under the SIL Open Font License; see `app/fonts/OFL.txt`.
