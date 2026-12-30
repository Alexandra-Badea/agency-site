import { budgets, type Studio } from "@/lib/content";

import { ContactForm } from "./ContactForm";

export function Contact({ studio }: { studio: Studio }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-coal py-24 md:py-36" aria-labelledby="contact-title">
      <div className="wrap relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow sd-up">Write to us</p>
          <h2 id="contact-title" className="display sd-up mt-6 text-[clamp(2.4rem,8vw,5.5rem)]">
            Got something
            <br /> to <span className="text-lime">say?</span>
          </h2>
          <p className="sd-up mt-8 max-w-[38ch] text-[1.05rem] leading-relaxed text-mute">
            Tell us what it is, when you need it and roughly what you can spend. A few lines is plenty. One of us replies within two working days.
          </p>
          <div className="sd-up mt-12 grid max-w-md gap-1 border-l-2 border-lime pl-6 text-bone/85">
            {studio.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="mt-3 text-mute">{studio.hours}</p>
          </div>
        </div>
        <div className="sd-up lg:col-span-6 lg:col-start-7">
          <ContactForm budgets={budgets} />
        </div>
      </div>
    </section>
  );
}
