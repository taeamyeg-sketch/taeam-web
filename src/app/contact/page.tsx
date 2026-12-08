import type { Metadata } from "next";
import {
  Phone,
  EnvelopeSimple,
  DeviceMobile,
  FirstAid,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Eyebrow } from "@/components/Eyebrow";
import { Divider } from "@/components/Pattern";
import {
  HELPLINE_DISPLAY,
  HELPLINE_HREF,
  HELPLINE_MENU,
  PRIVACY_EMAIL,
  SUPPORT_EMAIL,
} from "@/lib/contact";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Reach a person at Taeam, Edmonton's halal food delivery app. Call ${HELPLINE_DISPLAY}, email ${SUPPORT_EMAIL}, or send us a message. Customers, restaurants and drivers.`,
  alternates: { canonical: "https://taeam.ca/contact" },
  openGraph: {
    title: "Contact Taeam",
    description: `Call ${HELPLINE_DISPLAY}, email ${SUPPORT_EMAIL}, or send us a message. A person reads every one.`,
    type: "website",
    url: "https://taeam.ca/contact",
    siteName: "Taeam",
  },
};

/**
 * taeam.ca/contact: the door into Support for anyone, with or without an
 * account (SUPPORT_NO_DEAD_ENDS.md). Every route on this page reaches a
 * person: the helpline, support@, and the form, which opens a support ticket
 * through POST /api/inbound/form. Each error state on the form falls back to
 * the phone number, so nobody is left without a next step.
 */
export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="mt-3 text-4xl font-black uppercase leading-tight tracking-tight text-ink sm:text-5xl">
          Talk to a person.
        </h1>
        <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-soft">
          Customers, restaurants, drivers, or just curious. Call, email or write
          to us below, and someone on the Taeam team will get back to you.
        </p>

        {/* Who it is for, first: the fastest route for a live order, and 911
            for anything that cannot wait. */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          <div className="flex gap-4 rounded-xl border border-cream-line bg-white p-5">
            <DeviceMobile className="mt-0.5 h-6 w-6 shrink-0 text-gold-deep" weight="bold" aria-hidden />
            <p className="text-[15px] leading-relaxed text-ink-soft">
              <strong className="font-black text-ink">Have an order in progress?</strong>{" "}
              Open Help in the Taeam app, it&apos;s the fastest way.
            </p>
          </div>
          <div className="flex gap-4 rounded-xl border border-cream-line bg-white p-5">
            <FirstAid className="mt-0.5 h-6 w-6 shrink-0 text-red-deep" weight="bold" aria-hidden />
            <p className="text-[15px] leading-relaxed text-ink-soft">
              <strong className="font-black text-ink">Emergency?</strong>{" "}
              Call{" "}
              <a href="tel:911" className="font-bold text-ink underline decoration-ink/30 underline-offset-2">
                911
              </a>
              .
            </p>
          </div>
        </div>

        {/* Phone and email */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={HELPLINE_HREF}
            className="group flex items-start gap-4 rounded-xl border border-cream-line bg-white p-5 transition-colors hover:border-gold/40"
          >
            <Phone className="mt-1 h-6 w-6 shrink-0 text-gold-deep" weight="bold" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[11px] font-black uppercase tracking-[0.14em] text-ink-mute">
                Phone
              </span>
              <span className="block text-lg font-black tracking-tight text-ink">
                {HELPLINE_DISPLAY}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-mute">
                {HELPLINE_MENU}
              </span>
            </span>
          </a>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="group flex items-start gap-4 rounded-xl border border-cream-line bg-white p-5 transition-colors hover:border-gold/40"
          >
            <EnvelopeSimple className="mt-1 h-6 w-6 shrink-0 text-gold-deep" weight="bold" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[11px] font-black uppercase tracking-[0.14em] text-ink-mute">
                Email
              </span>
              <span className="block truncate text-lg font-black tracking-tight text-ink">
                {SUPPORT_EMAIL}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-mute">
                A person reads every one and replies.
              </span>
            </span>
          </a>
        </div>

        <p className="mt-5 flex gap-2.5 text-sm leading-relaxed text-ink-mute">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" weight="bold" aria-hidden />
          <span>
            Privacy requests, like seeing, fixing or deleting your data:{" "}
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="font-medium text-gold-deep underline decoration-gold-deep/40 underline-offset-2 hover:decoration-gold-deep"
            >
              {PRIVACY_EMAIL}
            </a>
            . We answer within 30 days, as the law requires.
          </span>
        </p>

        <Divider className="my-12" />

        <section aria-labelledby="write-title">
          <Eyebrow>Write to us</Eyebrow>
          <h2
            id="write-title"
            className="mt-3 text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl"
          >
            Send a message
          </h2>
          <p className="mt-2 max-w-xl leading-relaxed text-ink-mute">
            Give us an email or a phone number and we&apos;ll reply there. You
            get a reference number as soon as it&apos;s sent.
          </p>
          <ContactForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
