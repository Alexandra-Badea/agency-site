import { budgets } from "@/lib/content";

import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="cv-auto relative overflow-hidden bg-coal py-24 md:py-36" aria-labelledby="contact-title">
      <p className="ghost sd-drift-right bottom-10 text-[28vw]" data-text="Contact" aria-hidden="true" />
      <div className="wrap relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow sd-up">Get in touch</p>
          <h2 id="contact-title" className="display sd-up mt-6 text-[clamp(2.4rem,9vw,6rem)]">
            Let&apos;s build
            <br /> something
            <br /> <span className="text-lime">bold.</span>
          </h2>
          <p className="sd-up mt-8 max-w-[38ch] text-[1.05rem] leading-relaxed text-mute">
            Tell us what you&apos;re making, when you need it, and roughly what you can spend. A few lines are enough.
          </p>
          <div className="sd-up mt-12 max-w-md border-l-2 border-lime pl-6">
            <p className="label text-lime">A note before you send</p>
            <p className="mt-3 leading-relaxed text-bone/85">
              Nova Studio is made up. Messages from this form reach Alexa, who designed and built the site, so feel free to say hello.
            </p>
          </div>
        </div>
        <div className="sd-up lg:col-span-6 lg:col-start-7">
          <ContactForm budgets={budgets} />
        </div>
      </div>
    </section>
  );
}
