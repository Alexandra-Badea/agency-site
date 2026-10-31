import { budgets } from "@/lib/content";

import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="grain border-b-2 border-ink bg-pink" aria-labelledby="contact-title">
      <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="kicker">Start a project</p>
          <h2 id="contact-title" className="font-display mt-4 text-[clamp(3rem,7.5vw,6.25rem)]">
            Tell us what you&apos;re making
          </h2>
          <p className="mt-6 max-w-[40ch] text-[1.15rem] leading-relaxed">
            A few lines are enough: what it is, when you need it, and roughly what you can spend.
          </p>
          <div className="mt-8 max-w-md border-2 border-ink bg-sheet p-5">
            <p className="kicker">Before you send</p>
            <p className="mt-3 leading-relaxed">
              Nova Studio is made up. Messages from this form reach Alexa, who designed and built the site, so do say hello.
            </p>
          </div>
        </div>
        <ContactForm budgets={budgets} />
      </div>
    </section>
  );
}
