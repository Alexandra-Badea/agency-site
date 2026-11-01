import { Suspense } from "react";

import { getAbout, getCaseStudies, getHero, getProcess, getServices } from "@/lib/data";

import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { CtaBanner } from "./components/CtaBanner";
import { Cursor } from "./components/Cursor";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { SkipLink } from "./components/SkipLink";
import { Work } from "./components/Work";

export const revalidate = 60;

export default async function Home() {
  const [hero, studies, services, about, steps] = await Promise.all([getHero(), getCaseStudies(), getServices(), getAbout(), getProcess()]);

  return (
    <>
      <SkipLink />
      <Cursor />
      <Header />
      {/* Each boundary hydrates in its own task, so the page never blocks the main thread for long */}
      <main id="main">
        <Suspense>
          <Hero content={hero} studies={studies} facts={about.facts} />
        </Suspense>
        <Marquee
          top={services.map((s) => s.title)}
          bottom={["Independents only", "Berlin", "Since 2025", hero.availability || "Booking 2027"]}
        />
        <Suspense>
          <Work studies={studies} />
        </Suspense>
        <Suspense>
          <Services services={services} />
        </Suspense>
        <Suspense>
          <About about={about} />
        </Suspense>
        <Suspense>
          <Process steps={steps} />
        </Suspense>
        <Suspense>
          <CtaBanner />
        </Suspense>
        <Suspense>
          <Contact />
        </Suspense>
      </main>
      <Suspense>
        <Footer work={studies} />
      </Suspense>
    </>
  );
}
