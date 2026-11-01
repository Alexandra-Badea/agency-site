import Link from "next/link";

import { Cursor } from "./components/Cursor";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Arrow } from "./components/Icons";
import { SkipLink } from "./components/SkipLink";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <Cursor />
      <Header />
      <main id="main" className="relative overflow-hidden">
        <div className="hairline-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" aria-hidden="true" />
        <div className="wrap relative grid min-h-[100svh] content-center gap-10 pb-16 pt-32">
          <p className="eyebrow fade-in">Error 404</p>
          <h1 className="display glitch text-[clamp(7rem,34vw,24rem)] leading-[0.8] tracking-[-0.05em]" data-text="404">
            404
          </h1>
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="fade-in" style={{ ["--d" as string]: "200ms" } as React.CSSProperties}>
              <p className="display text-[clamp(2rem,4.5vw,3.75rem)]">
                This page <span className="text-lime">moved on.</span>
              </p>
              <p className="mt-5 max-w-[44ch] text-[1.05rem] leading-relaxed text-mute">
                The address might be mistyped, or the page no longer exists. The work is all still here.
              </p>
            </div>
            <div className="fade-in flex flex-wrap gap-3" style={{ ["--d" as string]: "300ms" } as React.CSSProperties}>
              <Link href="/" className="btn btn-lime">
                Back home <Arrow />
              </Link>
              <Link href="/#work" className="btn btn-line">
                View work
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
