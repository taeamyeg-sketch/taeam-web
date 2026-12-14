import Image from "next/image";
import Link from "next/link";
import { Seal } from "@/components/Pattern";
import { Reveal } from "@/components/Reveal";

/**
 * The halal-proof band: the one dark brand island in the middle of the page.
 * The problem in real citations (the strongest content on either site), then
 * Taeam's answer under the 2026-12-13 model: every kitchen is fully halal by
 * its written promise, method details are the restaurant's own and shown only
 * if it shares them, and Taeam never verifies, grades or ranks halal. Vivid gold on warm near-black so it reads as the brand, not
 * the cream ordering surface. Carries id="standard" for the nav/footer anchor.
 */
const STATS = [
  {
    big: "4 in 10",
    copy: "fast food spots couldn't say how their “halal” meat was actually slaughtered.",
    src: "CBC Marketplace, 2024",
  },
  {
    big: "12+",
    copy: "halal certifiers in Canada, and nobody regulates the certifiers themselves.",
    src: "CBC News, 2016",
  },
];

const ANSWER = [
  {
    title: "Only fully halal kitchens",
    copy: "Every restaurant promises us in writing that everything it serves is halal, and that no non-halal meat is prepared, stored or handled on site. We look at its supplier paperwork before it joins.",
  },
  {
    title: "The details, from the restaurant",
    copy: "A restaurant can share how its meat is slaughtered, whether it is stunned, and who certifies its supplier. When it does, its page shows it in the restaurant's name.",
  },
  {
    title: "Your standard, your call",
    copy: "Muslims follow different standards, and we never rank kitchens as more or less halal. If a detail matters to you, ask the restaurant.",
  },
];

export function TrustGap() {
  return (
    <section
      id="standard"
      className="relative overflow-hidden bg-noir py-20 text-white sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">
                The halal trust gap
              </p>
              <h2 className="mt-4 max-w-2xl font-black uppercase tracking-tight text-3xl leading-tight sm:text-5xl">
                Most apps just ask you to trust the label.
              </h2>
            </div>
            <Link
              href="/halal"
              className="group inline-flex items-center gap-1 border-b border-white/40 pb-0.5 text-sm font-semibold text-white/85 transition-colors hover:border-gold hover:text-gold"
            >
              Read the full research
              <span
                aria-hidden
              >
                →
              </span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {STATS.map((s, i) => (
            <Reveal key={s.big} delay={i * 90}>
              <div className="h-full rounded-xl border border-noir-line bg-noir-soft p-8">
                <p className="font-black tracking-tight text-5xl text-gold sm:text-6xl">
                  {s.big}
                </p>
                <p className="mt-3 text-lg leading-relaxed text-white/85">{s.copy}</p>
                <p className="mt-4 text-xs uppercase tracking-wide text-white/40">
                  {s.src}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Taeam's answer */}
        <Reveal>
          <div className="mt-14 flex items-start gap-4 border-t border-noir-line pt-10">
            <Seal className="mt-1.5 h-6 w-6 shrink-0 text-gold" />
            <p className="max-w-2xl font-black uppercase tracking-tight text-2xl leading-snug sm:text-3xl">
              On Taeam, every kitchen is fully halal. Here is what that
              means.
            </p>
          </div>
        </Reveal>

        {/* The answer, with an example of what a restaurant can choose to
            share beside it. */}
        <div className="mt-10 grid gap-10 md:grid-cols-[1.15fr_1fr] md:items-center">
          <div className="space-y-8">
            {ANSWER.map((row, i) => (
              <Reveal key={row.title} delay={i * 90}>
                <div className="border-t border-gold/40 pt-5">
                  <h3 className="font-semibold text-gold">{row.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
                    {row.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            {/* The trade behind the meat, above an example of the details a
                restaurant can share. */}
            <div className="relative mb-6 aspect-[4/5] overflow-hidden rounded-2xl border border-noir-line sm:aspect-[4/3]">
              <Image
                src="/trust-butcher.webp"
                alt="A butcher wrapping a parcel in paper behind the counter of a small independent halal butcher shop"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent" />
            </div>
            <div className="rounded-xl border border-noir-line bg-noir-soft p-6 sm:p-7">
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
                An example. A restaurant shows these details only if it chooses
                to, and always in its own name.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-14 flex flex-wrap items-center gap-5 border-t border-noir-line pt-10">
            <Link
              href="/how-we-verify"
              className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-noir"
            >
              How halal works on Taeam
            </Link>
            <span className="text-sm text-white/50">
              What every kitchen promises, what restaurants choose to share,
              and what we never claim.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
