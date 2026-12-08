import Image from "next/image";
import Link from "next/link";
import { InstagramLogo, EnvelopeSimple, ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { HELPLINE_DISPLAY, HELPLINE_HREF } from "@/lib/contact";

/**
 * Contact band. Mirrors the live taeam.ca "Get In Touch / Contact Us" section
 * (phone, Instagram, email; the full page with a form is /contact), redressed in the new site's design system so it
 * sits in the alternating light/dark rhythm right before the footer. Carries
 * id="contact" for the logo-menu / footer anchor.
 */
const CHANNELS = [
  {
    label: "Phone",
    value: HELPLINE_DISPLAY,
    href: HELPLINE_HREF,
    external: false,
    icon: Phone,
  },
  {
    label: "Instagram",
    value: "@taeam.ca",
    href: "https://instagram.com/taeam.ca",
    external: true,
    icon: InstagramLogo,
  },
  {
    label: "Email",
    value: "contact@taeam.ca",
    href: "mailto:contact@taeam.ca",
    external: false,
    icon: EnvelopeSimple,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      {/* The table after everyone's gone home — the quiet end of the page,
          right before the footer. */}
      <Reveal>
        <div className="relative mb-14 aspect-[21/9] overflow-hidden rounded-2xl">
          <Image
            src="/contact-band.webp"
            alt="A restaurant table after a shared meal has ended, plates pushed together under a single warm pendant"
            fill
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="object-cover"
          />
        </div>
      </Reveal>
      <Reveal>
        <Eyebrow>Get in touch</Eyebrow>
        <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-ink sm:text-4xl">
          Contact us
        </h2>
        <p className="mt-3 max-w-xl leading-relaxed text-ink-mute">
          Questions, press, or a kitchen that wants on Taeam? Reach out and we&apos;ll
          get back to you.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {CHANNELS.map((c) => (
          <Reveal key={c.label}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-xl border border-cream-line bg-white p-5 transition-colors hover:border-gold/40"
            >
              <c.icon className="h-6 w-6 shrink-0 text-gold-deep" weight="bold" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-black uppercase tracking-[0.14em] text-ink-mute">
                  {c.label}
                </span>
                <span className="block truncate text-lg font-black tracking-tight text-ink">
                  {c.value}
                </span>
              </span>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-ink-mute transition-colors group-hover:text-gold-deep"
                weight="bold"
                aria-hidden
              />
            </a>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 text-sm text-ink-mute">
        Need help with an order, or want to send us a message?{" "}
        <Link
          href="/contact"
          className="font-semibold text-gold-deep underline decoration-gold-deep/40 underline-offset-2 hover:decoration-gold-deep"
        >
          All the ways to reach us
        </Link>
      </p>
    </section>
  );
}
