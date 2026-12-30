/*
 * Nova's content. Sanity is the source when it's connected and filled in; this built-in copy is used
 * for anything it doesn't have yet, so the site is never empty.
 */

/** Risograph inks the posters are printed in */
export type Ink = "pink" | "yellow" | "black" | "blue" | "red" | "orange" | "teal";
export type PosterKind = "glow" | "moon" | "rays" | "stripes" | "wheels";

export type PosterSpec = {
  kind: PosterKind;
  inks: [Ink, Ink];
  words: string[];
  /** Other colourways, shown as the proofs on the case study */
  series?: [Ink, Ink][];
};

export type CaseStudy = {
  slug: string;
  client: string;
  /** One line under the client name: what the client is */
  sector: string;
  title: string;
  year: string;
  services: string[];
  /** The problem, in one plain sentence */
  problem: string;
  /** What we made */
  made: string;
  /** One honest result, or empty when there isn't one to report */
  result: string;
  /** The client's colour, used for the glow behind its work */
  accent: string;
  poster: PosterSpec;
  /** A real image instead of the drawn poster, when one is uploaded in Sanity */
  coverImageUrl?: string | null;
  coverImageAlt?: string | null;
};

export type Price = { title: string; from: string; description: string };
export type Person = { name: string; role: string; line: string; photo: string; photoAlt: string };
export type Studio = {
  heading: string;
  paragraphs: string[];
  people: Person[];
  /** The address, one line each */
  address: string[];
  phone: string;
  hours: string;
};
export type Hero = { headline: string; intro: string };
/** An experiment printed on the riso, not client work */
export type Offcut = PosterSpec & { title: string; note: string };

export const hero: Hero = {
  headline: "We make posters, identities and websites for people with something to say.",
  intro: "Two of us. No account managers.",
};

/** Newest first. The poster wall pastes them up oldest first, so the newest ends up on top. */
export const caseStudies: CaseStudy[] = [
  {
    slug: "kiln-street-cinema",
    client: "Kiln Street Cinema",
    sector: "A volunteer-run cinema in Leyton",
    title: "A poster a week, printed by the volunteers",
    year: "2026",
    services: ["Posters", "Print template"],
    problem: "Weeknights were half empty, and every poster was a favour from someone's cousin.",
    made: "A two-ink poster template the volunteers fill in on Monday and print on the cinema's own risograph. One grid, one typeface, one rule for where the film's title goes. We taught four of them to use it in an afternoon, then left them to it.",
    result: "They've printed one every week since March.",
    accent: "#ff4b3e",
    poster: { kind: "rays", inks: ["yellow", "pink"], words: ["Kiln St.", "Cinema"], series: [["yellow", "red"], ["orange", "blue"]] },
  },
  {
    slug: "spoke-and-mend",
    client: "Spoke & Mend",
    sector: "A bike repair co-op in Clapton",
    title: "Twenty prices, on the wall and online",
    year: "2026",
    services: ["Website", "Signage"],
    problem: "There was a queue down the street every Saturday, and the prices were on a chalkboard.",
    made: "A small website with the twenty repairs people actually ask for, each at a fixed price, and booking by the half hour. The same twenty prices hang in the workshop, in type you can read from the door.",
    result: "None yet. It launched in September.",
    accent: "#ff6c2f",
    poster: { kind: "wheels", inks: ["orange", "black"], words: ["Spoke &", "Mend"], series: [["pink", "blue"], ["yellow", "black"]] },
  },
  {
    slug: "slack-water-records",
    client: "Slack Water Records",
    sector: "A small label for club music",
    title: "Covers drawn by the music",
    year: "2025",
    services: ["Identity", "Record covers"],
    problem: "Forty releases a year, and no budget for a designer on each one.",
    made: "A small program that draws each cover from the track itself: the tempo sets the stripes, the key sets the inks. The label makes a cover the day the master comes back. We wrote the rules and haven't touched a cover since.",
    result: "",
    accent: "#00c2a8",
    poster: { kind: "stripes", inks: ["teal", "black"], words: ["Slack", "Water"], series: [["pink", "blue"], ["yellow", "black"]] },
  },
];

/**
 * The posters in the poster wall's frames, in the order they're pasted up (the newest last). They're
 * part of the footage, so they're fixed here rather than edited in Sanity.
 */
export const wallPosters = ["slack-water-records", "spoke-and-mend", "kiln-street-cinema"] as const;

export const prices: Price[] = [
  {
    title: "Posters",
    from: "£600",
    description: "One poster or a series. Printed on our risograph, or handed over as files for someone else's.",
  },
  {
    title: "Identities",
    from: "£4,000",
    description: "A mark, type and colour, and the rules for using them written on one page. A name too, if you need one.",
  },
  {
    title: "Websites",
    from: "£6,000",
    description: "Small, fast sites that do one job. We design and build them ourselves, so nothing gets lost on the way.",
  },
];

export const studio: Studio = {
  heading: "Two people and a risograph.",
  paragraphs: [
    "Mira draws, Sam builds, and both of us print. We work from a unit in a Hackney mews, with the door open most afternoons.",
    "We take one project at a time each. When we're full, we say so, and tell you when we won't be.",
  ],
  people: [
    {
      name: "Mira Voss",
      role: "Posters, identities, type",
      line: "Draws everything by hand first. Most of it goes in the bin.",
      photo: "/studio/mira.webp",
      photoAlt: "A hand smoothing a freshly pasted poster flat with a wide brush",
    },
    {
      name: "Sam Okafor",
      role: "Websites, the risograph",
      line: "Makes the posters work on a phone. Has opinions about paper weight.",
      photo: "/studio/sam.webp",
      photoAlt: "A hand loading a paste brush from a bucket",
    },
  ],
  address: ["Unit 4, 11 Mallard Mews", "London E8 2NQ"],
  // 020 7946 0xxx is kept by Ofcom for drama, so this number can never ring anyone
  phone: "020 7946 0381",
  hours: "Monday to Thursday, 10 to 6. Fridays we print.",
};

/** Built in only: they're the studio's own experiments, so there's nothing for a client to edit */
export const offcuts: Offcut[] = [
  { title: "Open late", kind: "glow", inks: ["yellow", "black"], words: ["Open", "Late"], note: "A light-box test. Yellow over black, printed until the drum ran dry." },
  { title: "Night bus", kind: "moon", inks: ["pink", "blue"], words: ["Night", "Bus"], note: "The ride home, in two inks. Nobody asked for it." },
  { title: "Sunday", kind: "rays", inks: ["orange", "blue"], words: ["Sun", "Day"], note: "The second ink is out of register on purpose. Mostly." },
  { title: "Hum", kind: "stripes", inks: ["pink", "black"], words: ["Hum"], note: "Stripes counted from a song we had on repeat all of January." },
  { title: "Brakes", kind: "wheels", inks: ["yellow", "blue"], words: ["Brakes"], note: "Two wheels and too much yellow." },
];

export const budgets = ["Under £2k", "£2k–£6k", "£6k–£15k", "£15k+", "Not sure yet"];

const spelled = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
/** Small counts read better as words in headings: "Three projects", not "3 projects" */
export const spell = (n: number) => spelled[n] ?? String(n);
