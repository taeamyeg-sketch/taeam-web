import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { TransitionLink } from "@/components/transition/PageTransition";
import { SEALED, orderHref } from "@/lib/launch";
import { JoinWaitlistButton } from "@/components/JoinWaitlistButton";

export const metadata: Metadata = {
  title: "How halal works on Taeam",
  description:
    "Every restaurant on Taeam is a fully halal kitchen and promises it in writing. Slaughter method and stunning are the restaurant's own details, shown only when it shares them. Taeam does not certify or rule on halal.",
  openGraph: {
    title: "How halal works on Taeam",
    description:
      "What every kitchen promises, what a restaurant can choose to share, and what Taeam never claims.",
    type: "article",
    url: "https://taeam.ca/how-we-verify",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Taeam, how halal works",
      },
    ],
  },
};

// The URL stays /how-we-verify so printed links and search results keep
// working; the page itself follows the 2026-12-13 model, in step with the app:
// - Taeam lists only fully halal kitchens. The written promise in the partner
//   agreement (clause 4.8) is the one thing Taeam states about a restaurant.
// - Method, stunning and certifier are the restaurant's own details, shown
//   only if it publishes them, credited to it. Unpublished shows nothing.
// - Taeam does not verify, certify, grade or rule on halal in public: no
//   tiers, badges or seals, and no promise about any one restaurant. Taeam
//   does look at supplier paperwork privately before a kitchen joins, and may
//   say so, but never as a certification. Nothing here may say "audit" or
//   "inspect" about Taeam's own look (launch test plan B6 #43).
const STEPS = [
  {
    title: "The halal promise, in writing",
    copy: "Every restaurant signs our partner agreement, which says everything it serves on Taeam is halal, and no non-halal meat or poultry is prepared, stored or handled on its premises. A restaurant that cannot promise that does not join.",
  },
  {
    title: "We look at the paperwork first",
    copy: "Before a restaurant joins, it shows us its meat suppliers and their halal paperwork, and we look through it privately. That is how we decide who we list. It is not a certification, a religious ruling or an inspection.",
  },
  {
    title: "The restaurant decides what to share",
    copy: "A restaurant can choose to show how its meat is slaughtered, whether it is stunned, and who certifies its supplier. If it shares a detail, its page shows it as shared by the restaurant. If it does not, nothing is shown.",
  },
  {
    title: "You decide by your own standard",
    copy: "Muslims follow different standards. We show you what a restaurant has shared and leave the decision with you. If a detail matters to you, ask the restaurant.",
  },
];

const HARD_LINES = [
  {
    title: "Halal only",
    copy: "Every item a restaurant sells on Taeam has to be halal. We do not list halal sections, halal corners, or halal on request.",
  },
  {
    title: "No non-halal meat on site",
    copy: "The restaurant promises that no non-halal meat or poultry is prepared, stored or handled on its premises, and tells us if it shares equipment with another business that does.",
  },
  {
    title: "No verdicts from us",
    copy: "We do not certify or grade any restaurant, and we never call one kitchen more halal than another. If you think a restaurant has broken its promise, tell us and we will look into it.",
  },
];

export default function HowWeVerifyPage() {
  return (
    <>
      <Header overlay overlayTone="noir" />

      {/* ── Dark brand island: the claim ── */}
      <section className="relative overflow-hidden bg-noir pb-20 pt-32 text-white sm:pb-24 sm:pt-40">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div>
            <Eyebrow tone="bright">How halal works</Eyebrow>
            <h1 className="mt-4 max-w-3xl text-4xl font-black uppercase leading-none tracking-tight sm:text-6xl">
              Halal kitchens only. <span className="text-gold">Your standard.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              Taeam only lists fully halal kitchens, and every restaurant
              promises that in writing before it joins. We are not a halal
              certifier. We do not rule on halal, and we do not grade
              kitchens. Here is how it works.
            </p>
          </div>
        </div>
      </section>

      {/* ── Light: the check, step by step ── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <Eyebrow>Joining Taeam</Eyebrow>
          <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-ink sm:text-4xl">
            Step by step.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal className="lg:order-2">
            <div className="relative h-64 overflow-hidden rounded-2xl border border-cream-line sm:h-80 lg:sticky lg:top-24 lg:h-[560px]">
              <Image
                src="/verify-audit.jpg"
                alt="Supplier paperwork being reviewed on a clipboard at a stainless steel counter in a restaurant kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-[38%_center]"
              />
            </div>
          </Reveal>
          <div className="space-y-10 lg:order-1">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={(i % 2) * 90}>
                <div className="grid gap-4 border-t border-cream-line pt-8 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <span className="text-4xl font-black tracking-tight text-gold-deep sm:w-16 sm:text-5xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl leading-relaxed text-ink-mute">
                      {step.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Light, deep: neutrality ── */}
      <section className="bg-cream-deep py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>No ranking</Eyebrow>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-ink sm:text-4xl">
              Your standard, not ours.
            </h2>
            <div className="mt-4 max-w-xl space-y-4 leading-relaxed text-ink-mute">
              <p>
                Scholars hold different opinions on stunning and on machine
                slaughter, and communities do too. We do not support one view
                and we do not discourage another. That ruling is not ours to
                make.
              </p>
              <p>
                So we never rank kitchens as more or less halal, and we never
                put a badge, a tier or a seal on a restaurant. When a
                restaurant shares its method, it appears in the
                restaurant&apos;s name, and every method looks the same.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            {/* Where the meat comes in: boxes on a prep table at the back
                door. */}
            <div className="relative mb-6 aspect-[3/2] overflow-hidden rounded-2xl border border-cream-line">
              <Image
                src="/verify-supplier.webp"
                alt="Plain cardboard boxes stacked on a stainless prep table at the back door of a restaurant kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-xl bg-noir p-6 text-white sm:p-7">
              <div className="mb-4 flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                  Shared by the restaurant
                </span>
              </div>
              <div className="space-y-2">
                {[
                  ["Chicken", "Hand · non-stunned"],
                  ["Beef", "Machine · stunned"],
                  ["Lamb", "Hand · non-stunned"],
                ].map(([meat, method]) => (
                  <div
                    key={meat}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.07] px-4 py-3"
                  >
                    <span className="text-sm font-bold text-white">{meat}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-gold">
                      {method}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-white/40">
                An example. A restaurant shows these details only if it
                chooses to. No method is ranked, and the choice stays yours.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Dark brand island: supplier privacy ── */}
      <section className="relative overflow-hidden bg-noir py-20 text-white sm:py-28">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <Eyebrow tone="bright">Supplier privacy</Eyebrow>
            <h2 className="mt-3 max-w-2xl text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
              What stays between the restaurant and us.
            </h2>
            <div className="mt-4 max-w-xl space-y-4 leading-relaxed text-white/70">
              <p>
                A restaurant&apos;s suppliers, and what it pays them, are its
                business. Our agreement with every restaurant says we keep its
                suppliers private, so we never publish them in the app or
                share them with another restaurant.
              </p>
              <p className="font-semibold text-white">
                What never changes: every kitchen makes the same halal promise,
                whatever it chooses to share.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "What you see",
                copy: "That the kitchen is fully halal, plus any details the restaurant chooses to share, such as slaughter method, stunning or certifier.",
              },
              {
                title: "What stays private",
                copy: "The supplier's name, the paperwork, the invoices and the prices. They stay between the restaurant and us.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 90}>
                <div className="h-full rounded-xl border border-noir-line bg-noir-soft p-8">
                  <h3 className="font-semibold text-gold">{card.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/70">
                    {card.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── The hard lines. The band photo (a kitchen closed for the night) is
          near-black, so rather than dropping a dark rectangle into a cream
          section it carries the heading itself: the image IS the header
          treatment, and the refusal cards stay on cream below it. ── */}
      <section className="pb-20 sm:pb-28">
        <div className="relative isolate overflow-hidden bg-noir">
          <Image
            src="/verify-lines.webp"
            alt="A small commercial kitchen closed for the night, wiped down, lit by a single lamp above the pass"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <span className="absolute inset-0 bg-gradient-to-r from-noir via-noir/75 to-noir/25" />
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <Reveal>
              <Eyebrow tone="bright">The rules</Eyebrow>
              <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
                Our hard lines.
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-white/70">
                We only list fully halal kitchens. The first two rules are in
                the agreement every restaurant signs. The third is ours.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {HARD_LINES.map((line, i) => (
            <Reveal key={line.title} delay={(i % 3) * 90}>
              <div className="h-full rounded-xl border border-cream-line bg-cream p-6 shadow-card">
                <span className="text-xs font-black uppercase tracking-[0.14em] text-red-deep">
                  The rule
                </span>
                <h3 className="mt-2.5 text-lg font-black uppercase tracking-tight text-ink">
                  {line.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-mute">
                  {line.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Light: closing CTA ── */}

      <section className="mx-auto max-w-6xl px-4 pb-20 text-center sm:px-6 sm:pb-28">
        <Reveal>
          <div className="rounded-xl bg-cream-deep px-6 py-14 sm:py-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-black uppercase leading-tight tracking-tight text-ink sm:text-4xl">
              See it before you order.
            </h2>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink-mute">
              Every restaurant page says the kitchen is fully halal, and shows
              any details the restaurant has chosen to share.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              {SEALED ? (
                <JoinWaitlistButton className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-noir">
                  Join the waitlist
                </JoinWaitlistButton>
              ) : (
                <TransitionLink
                  href={orderHref()}
                  className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-noir"
                >
                  Browse the kitchens
                </TransitionLink>
              )}
              <Link
                href="/halal"
                className="group inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
              >
                Read the trust gap research
                <span
                  aria-hidden
                >
                  →
                </span>
              </Link>
              <Link
                href="/halal/hand-vs-machine"
                className="group inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
              >
                Hand or machine, explained
                <span
                  aria-hidden
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}
