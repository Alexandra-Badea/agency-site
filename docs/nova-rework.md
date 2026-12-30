# Nova rework: what was agreed, and what was built

Nova goes from a 14-person Berlin agency to a two-person London studio with one obsession: posters. The plan below was confirmed before any code was written; the notes under "Built" say where it ended up.

## The studio

- **Mira Voss**: posters, identities and type. "Draws everything by hand first. Most of it goes in the bin."
- **Sam Okafor**: websites and the risograph. "Makes the posters work on a phone. Has opinions about paper weight."
- Unit 4, 11 Mallard Mews, London E8 2NQ. No Mallard Mews turns up in London (there are ones in Harpenden, South Elmsall and Grimsby). No Companies House number or "Ltd", since an invented one could belong to a real company.
- Phone: 020 7946 0381. Ofcom keeps 020 7946 0000 to 0999 for drama, so it can never ring anyone.
- Prices: posters from £600, identities from £4,000, websites from £6,000.
- Photos are of hands at work, not invented faces.
- Voice: "We make posters, identities and websites for people with something to say. Two of us. No account managers."

## The three case studies

1. **Kiln Street Cinema**, a volunteer-run cinema in Leyton. The newest, and the last poster pasted on the wall.
   Problem: weeknights were half empty, and every poster was a favour from someone's cousin.
   Made: a weekly two-ink poster template the volunteers fill in and print themselves.
   Result: they've printed one every week since March.
2. **Slack Water Records**, a small club label.
   Problem: forty releases a year and no budget for a designer on each.
   Made: covers drawn by a small program from each track's tempo and key.
   Result: none. The page says "Nothing to report yet."
3. **Spoke & Mend**, a bike repair co-op in Clapton.
   Problem: a queue down the street every Saturday, and prices on a chalkboard.
   Made: a site with 20 fixed repair prices and half-hour booking.
   Result: none yet. It launched in September.

Nachtlicht, Nordnacht and Velo Kollektiv are gone, with every number the old case studies had.

### Name checks

- The label was going to be Low Tide Records, but [Low Tide Recordings](https://www.discogs.com/release/13766047-Dubzta-All-Alone-EP) is a real UK label, so it's Slack Water Records (no results).
- Kiln Street Cinema and Spoke & Mend: no results.
- **Nova Studio is a real name in the UK.** [hellonovastudio.com](https://hellonovastudio.com/) is a UK design studio for small businesses, and there's a Nova Studio Digital Limited in London E17 on Companies House. The site now calls itself just "Nova" and claims no company registration, but a London design studio called Nova could still be mistaken for them. Renaming (and the subdomain with it) is the only full fix; it's Alexa's call.

## The opening

The poster wall, scrubbed frame by frame as you scroll. Shots, frame numbers and file names: [poster-wall-frames.md](poster-wall-frames.md).

## Built

- **Poster wall** (`app/components/PosterWall.tsx`): five screen heights of scroll, while the stage stays put and the frames play. Six shots with a counter ("03 / 06 · Slack Water Records, 2025"), the headline over the bare wall, "Two of us. No account managers." with the first poster, "Posters from £600." at the torn corner, and at the end "Newest project: Kiln Street Cinema" with a button. The poster itself is a link once the wall has stopped; the script measures where it lands on the screen. Wide screens load the 1600 × 900 frames, phones held upright the 810 × 1440 ones (every other frame). With motion turned off there's no film: the finished wall at dusk, the headline and the link. Lenis smooths the scroll on GSAP's clock, and section links go through it.
- **Frames**: drawn stand-ins for now (`pnpm wall-frames`), from the four real poster PNGs (`pnpm poster-art`).
- **Work**: the three projects, each as the problem, what we made and the result, with "Nothing to report yet." where there isn't one. The case study pages have the same three, then the proofs (the poster in three colourways) and the next project. The big lime results numbers are gone.
- **Offcuts**: the shuffling pile of code-drawn posters moved here from the opening, as five experiments with a dry line each ("Two wheels and too much yellow."). They no longer link anywhere, since they're not client work. It only shuffles while on screen.
- **Studio**: the two people with their hands-at-work photos, the address, phone and hours.
- **Prices**: three lines, "from" each. Fixed price, half up front.
- **Contact**: the same form, checked in the browser and on the server, sent through Resend. The confirmation says "Thanks, Ada. It's in our inbox. One of us will write back to ada@example.com within two working days." Budgets in pounds.
- **Gone**: the Berlin clock (it showed "--:--" until the page's script ran), the marquee, the turning "Open for 2027" badge, services, the four-step process, "Your brand. Amplified.", every "made up" note, and the "Designed and built by Pages by Alexa" line in the footer. The site still asks search engines not to index it.
- **Sanity**: the opening, studio, prices and case studies have the new fields (intro; people, address, phone, hours; from; problem, made, result). The site only reads documents that have them, so the old agency's content in Sanity is ignored and the built-in copy shows until `pnpm seed --replace` is run. That also deletes the old process steps.
