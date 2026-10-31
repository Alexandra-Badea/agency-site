import Link from "next/link";

import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { RisoLine } from "./components/RisoText";
import { SkipLink } from "./components/SkipLink";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" className="relative overflow-hidden border-b-2 border-ink">
        <div className="wrap grid min-h-[calc(100dvh-4rem)] content-center gap-8 py-16">
          <p className="kicker">Error 404</p>
          <h1 className="font-display riso-jam text-[clamp(7rem,38vw,26rem)] leading-[0.8]">
            <RisoLine>404</RisoLine>
          </h1>
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="font-display text-[clamp(2.2rem,5vw,4rem)]">This page jammed in the printer</p>
              <p className="mt-4 max-w-[46ch] text-[1.15rem] leading-relaxed">
                The address might be mistyped, or the page has been taken off the wall. Everything else is still on the drying rack.
              </p>
            </div>
            <div className="grid gap-3 min-[420px]:flex min-[420px]:flex-wrap">
              <Link href="/" className="btn">
                Back to the start
              </Link>
              <Link href="/#work" className="btn btn-outline">
                See the work
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
