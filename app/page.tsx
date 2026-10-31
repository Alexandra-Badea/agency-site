import { getAbout, getCaseStudies, getHero, getProcess, getServices } from "@/lib/data";

import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { SkipLink } from "./components/SkipLink";
import { Work } from "./components/Work";

export const revalidate = 60;

export default async function Home() {
  const [hero, studies, services, about, steps] = await Promise.all([
    getHero(),
    getCaseStudies(),
    getServices(),
    getAbout(),
    getProcess(),
  ]);

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero content={hero} />
        <Work studies={studies} />
        <Services services={services} />
        <About about={about} />
        <Process steps={steps} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
