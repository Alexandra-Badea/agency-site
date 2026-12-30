import { Suspense } from "react";

import { caseStudies as builtInStudies, offcuts, wallPosters } from "@/lib/content";
import { getCaseStudies, getHero, getPrices, getStudio } from "@/lib/data";

import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Cursor } from "./components/Cursor";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Offcuts } from "./components/Offcuts";
import { PosterWall } from "./components/PosterWall";
import { Prices } from "./components/Prices";
import { SkipLink } from "./components/SkipLink";
import { Work } from "./components/Work";

export const revalidate = 60;

export default async function Home() {
  const [hero, studies, prices, studio] = await Promise.all([getHero(), getCaseStudies(), getPrices(), getStudio()]);

  // The wall's posters are in the footage, so they're found by slug; a project taken off the site
  // still gets its name on the counter, but the last poster only links to a case study that exists
  const find = (slug: string) => studies.find((s) => s.slug === slug) ?? builtInStudies.find((s) => s.slug === slug)!;
  const [first, second, newest] = wallPosters.map(find);
  const newestLive = studies.some((s) => s.slug === newest.slug);
  const sceneNames = [
    "A bare wall",
    "Paste",
    `${first.client}, ${first.year}`,
    `${second.client}, ${second.year}`,
    "Someone else's gig",
    `${newest.client}, ${newest.year}`,
  ];
  const cheapest = prices[0];

  return (
    <>
      <SkipLink />
      <Cursor />
      <Header />
      {/* Each boundary hydrates in its own task, so the page never blocks the main thread for long */}
      <main id="main">
        <PosterWall
          headline={hero.headline}
          intro={hero.intro}
          priceLine={cheapest ? `${cheapest.title} from ${cheapest.from}.` : ""}
          sceneNames={sceneNames}
          newest={{ href: newestLive ? `/work/${newest.slug}` : "/#work", client: newest.client, title: newest.title }}
        />
        <Suspense>
          <Work studies={studies} />
        </Suspense>
        <Suspense>
          <Offcuts offcuts={offcuts} />
        </Suspense>
        <Suspense>
          <About studio={studio} />
        </Suspense>
        <Suspense>
          <Prices prices={prices} />
        </Suspense>
        <Suspense>
          <Contact studio={studio} />
        </Suspense>
      </main>
      <Suspense>
        <Footer work={studies} studio={studio} />
      </Suspense>
    </>
  );
}
