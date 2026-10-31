/*
 * Nova Studio's content. Sanity is the source when it's connected and filled in; this built-in
 * copy is used for anything it doesn't have yet, so the site is never empty.
 * Nova Studio and every client below are made up.
 */

export type Ink = "pink" | "yellow" | "black";
export type PosterKind = "glow" | "moon" | "rays" | "stripes" | "wheels";

export type CaseStudy = {
  slug: string;
  client: string;
  /** One line under the client name: what the client is */
  sector: string;
  title: string;
  year: string;
  services: string[];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  results: { value: string; label: string }[];
  poster: { kind: PosterKind; inks: [Ink, Ink]; words: string[] };
  /** A real image instead of the drawn poster, when one is uploaded in Sanity */
  coverImageUrl?: string | null;
  coverImageAlt?: string | null;
};

export type Service = { title: string; description: string; tags: string[] };
export type Step = { title: string; duration: string; description: string };
export type Person = { name: string; role: string };
export type About = { heading: string; paragraphs: string[]; team: Person[]; facts: { label: string; value: string }[] };
export type Hero = { headline: [string, string]; subheadline: string; availability: string };

export const hero: Hero = {
  headline: ["Small companies.", "Loud brands."],
  subheadline:
    "Nova is a design studio in Berlin. We make identities, campaigns and websites for independents who would rather be remembered than blend in.",
  availability: "Booking from January 2027",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "nachtlicht",
    client: "Nachtlicht",
    sector: "Late-night kiosks across Berlin",
    title: "One glowing sign for eleven corner shops",
    year: "2026",
    services: ["Naming", "Identity", "Signage"],
    summary: "An identity for eleven late-night kiosks that reads from across the street at two in the morning.",
    challenge:
      "Eleven kiosks, eleven hand-painted signs and no shared name. Regulars loved their own corner shop, but nobody knew the shops belonged together, so none of them could recommend the others.",
    approach:
      "We kept what people loved about each shop and gave them one thing in common: a lit wordmark that works as a light box over the door, a sticker on the fridge and the header on every receipt. Each shop keeps its street number as its own name, so Nachtlicht 44 is still the one on the corner of Weserstraße.",
    outcome:
      "All eleven shops were relit in one weekend. The light boxes have turned into a map: people now walk from one Nachtlicht to the next, and three more kiosks have asked to join.",
    results: [
      { value: "11", label: "shops relit in a single weekend" },
      { value: "3", label: "more kiosks asked to join" },
    ],
    poster: { kind: "glow", inks: ["yellow", "black"], words: ["Nacht", "licht"] },
  },
  {
    slug: "nordnacht",
    client: "Nordnacht",
    sector: "Night trains from Berlin to the Baltic",
    title: "A brand that sells waking up somewhere else",
    year: "2026",
    services: ["Strategy", "Identity", "Website"],
    summary: "A brand and booking site for a night-train start-up, built around the one thing a plane can't offer.",
    challenge:
      "Two routes, one carriage of sleepers and a booking form with nine steps. Next to a cheap flight, a twelve-hour train looked slow, and the website made it feel slower.",
    approach:
      "We stopped comparing the train with planes and sold the night instead: you fall asleep in Berlin and wake up by the sea. The identity borrows from old printed timetables, and the booking site takes three steps on a phone, with your cabin shown as a real floor plan.",
    outcome: "Booking went from nine steps to three, and the first summer season sold out in six weeks.",
    results: [
      { value: "3", label: "steps to book, down from nine" },
      { value: "6 weeks", label: "to sell out the first summer" },
    ],
    poster: { kind: "moon", inks: ["pink", "black"], words: ["Nord", "nacht"] },
  },
  {
    slug: "kiezkino",
    client: "Kiezkino",
    sector: "A 1950s cinema, bought back by its neighbours",
    title: "Posters the volunteers print themselves",
    year: "2025",
    services: ["Campaign", "Print system", "Website"],
    summary: "A weekly poster system and a tiny ticket site for a neighbourhood cinema with 600 co-owners and no marketing budget.",
    challenge:
      "The cinema had 212 seats, 600 co-owners and no money for advertising. Premieres sold out, but weeknights were half empty, and every poster was a favour from someone's cousin.",
    approach:
      "We designed a poster system the volunteers can fill in and print on the cinema's own risograph every Monday, in two inks, with no design software. The ticket site does one thing: you pick a seat in two taps and show the screen at the door.",
    outcome: "Weeknight screenings now sell out more often than weekends did before, and the posters have become something people collect.",
    results: [
      { value: "212", label: "seats, booked in two taps" },
      { value: "52", label: "posters a year, printed in-house" },
    ],
    poster: { kind: "rays", inks: ["yellow", "pink"], words: ["Kiez", "kino"] },
  },
  {
    slug: "kanal-records",
    client: "Kanal Records",
    sector: "An independent label for club music",
    title: "Covers drawn by the music itself",
    year: "2025",
    services: ["Identity", "Generative design", "Motion"],
    summary: "A visual system that turns every release into its own cover, drawn from the track's tempo and key.",
    challenge:
      "Forty releases a year and no budget for a designer on each one. The covers looked like they came from forty different labels, and the label itself had no face.",
    approach:
      "We wrote a small program that draws each cover from the release's tempo and key: 128 beats per minute becomes 128 stripes, and the key sets the colour. Every record is different, and together they read as one family. The same rules animate the visuals for live sets.",
    outcome: "A new cover now takes minutes, not a week, and fans have started collecting the series by colour.",
    results: [
      { value: "40", label: "covers a year from one system" },
      { value: "128", label: "stripes for 128 beats per minute" },
    ],
    poster: { kind: "stripes", inks: ["yellow", "black"], words: ["Kanal"] },
  },
  {
    slug: "velo-kollektiv",
    client: "Velo Kollektiv",
    sector: "A bike repair co-op in Neukölln",
    title: "No more Saturday queue",
    year: "2026",
    services: ["Website", "Booking", "Signage"],
    summary: "A website where you book a repair slot and know the price before you wheel the bike in.",
    challenge:
      "Every Saturday there was a queue down the street, prices were written on a chalkboard, and half the morning went on explaining why a puncture costs what it costs.",
    approach:
      "We put the twenty most common repairs online with a fixed price each, added booking by the half hour and a text message when the bike is ready. In the workshop, the same prices hang on the wall in big type.",
    outcome: "The Saturday queue is gone, and the mechanics spend the morning fixing bikes instead of quoting.",
    results: [
      { value: "20", label: "repairs with a price up front" },
      { value: "0", label: "people queuing on Saturdays" },
    ],
    poster: { kind: "wheels", inks: ["pink", "black"], words: ["Velo"] },
  },
];

export const services: Service[] = [
  {
    title: "Brand strategy",
    description: "What you stand for, who it's for and how you sound, written down so everyone on your team can use it.",
    tags: ["Positioning", "Naming", "Tone of voice"],
  },
  {
    title: "Visual identity",
    description: "Logo, type, colour and the rules that hold them together, built to work on a sticker as well as a billboard.",
    tags: ["Logo", "Type", "Colour", "Guidelines"],
  },
  {
    title: "Websites",
    description: "Fast sites that do one job well, whether that's booking, selling or getting people through the door.",
    tags: ["Design", "Build", "Booking", "Shops"],
  },
  {
    title: "Campaigns and print",
    description: "Posters, launches and social, made to be noticed on a crowded street and still make sense in a feed.",
    tags: ["Posters", "Launches", "Social"],
  },
  {
    title: "Spaces and signage",
    description: "Shop fronts, light boxes and wayfinding, so the brand still works when someone is standing in front of it.",
    tags: ["Shop fronts", "Signage", "Wayfinding"],
  },
];

export const about: About = {
  heading: "Fourteen people in an old print shop in Neukölln.",
  paragraphs: [
    "We started Nova in 2025 in a room that still smelled of ink, and we kept the risograph. Most of our clients find us through a poster.",
    "We work with independents: shops, venues, labels and young companies that can't outspend anyone, so they have to be remembered. Small teams, one project lead from start to finish, and no account managers in between.",
  ],
  team: [
    { name: "Mira Voss", role: "Founder and creative director" },
    { name: "Jonas Ekberg", role: "Strategy" },
    { name: "Priya Nair", role: "Design lead" },
    { name: "Félix Moreau", role: "Digital lead" },
  ],
  facts: [
    { label: "Studio", value: "14 people" },
    { label: "A typical project", value: "About 4 months" },
    { label: "Based in", value: "Berlin" },
    { label: "Working with", value: "Clients across Europe" },
  ],
};

export const process: Step[] = [
  { title: "Listen", duration: "1 to 2 weeks", description: "We talk to you, your customers and the people on your shop floor before we draw anything." },
  { title: "Decide", duration: "2 weeks", description: "One page that says what the brand is for. Every later decision gets checked against it." },
  { title: "Make", duration: "4 to 8 weeks", description: "We show work early and often, in the real places it will live: on the street, on a phone, on the door." },
  { title: "Hand over", duration: "1 to 2 weeks", description: "Files, guidelines and a session with your team, so you can carry it on without us." },
];

export const budgets = ["Under €10k", "€10k to €25k", "€25k to €50k", "Over €50k", "Not sure yet"];

const spelled = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
/** Small counts read better as words in headings: "Five clients", not "5 clients" */
export const spell = (n: number) => spelled[n] ?? String(n);
