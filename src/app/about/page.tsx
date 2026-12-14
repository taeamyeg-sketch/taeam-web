import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Divider, Rule } from "@/components/Pattern";
import { Reveal } from "@/components/Reveal";
import { SEALED, orderHref } from "@/lib/launch";
import { JoinWaitlistButton } from "@/components/JoinWaitlistButton";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Taeam is Edmonton's halal food delivery platform. Only fully halal kitchens, built by the community it serves.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32">
        <Reveal>
          <p
            className="text-3xl text-gold"
            lang="ar"
            dir="rtl"
            style={{ fontFamily: "var(--font-arabic)" }}
          >
            طعام
          </p>
          <h1 className="mt-4 font-black uppercase tracking-tight text-4xl leading-tight text-ink sm:text-5xl">
            We made halal the whole point.
          </h1>
        </Reveal>

        {/* The room this is all for: an ordinary Edmonton halal table on a
            winter night. Sits between the headline and the argument so the
            page has a face before it has a case. */}
        <Reveal>
          <div className="relative mt-10 aspect-[3/2] overflow-hidden rounded-2xl border border-cream-line">
            <Image
              src="/about-table.webp"
              alt="Four friends sharing a late dinner around a table in an Edmonton halal restaurant on a winter evening"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-ink-soft">
            <p>
              For everyone who&rsquo;s ever stood in front of a delivery app
              squinting at a menu, wondering if the chicken is actually halal.
              This is for you.
            </p>
            <p>
              The big platforms treat halal as a search filter, a tag on a
              menu nobody reads twice. We built Taeam so the question never
              comes up: we only list fully halal kitchens. Every restaurant
              promises us in writing that everything it serves is halal, and
              we look at its supplier paperwork before it joins. If a
              restaurant wants to share more, like how its meat is
              slaughtered, it puts that on its page in its own name.
            </p>
            <p>
              We&rsquo;re starting where we live, in Edmonton, Alberta. Local
              kitchens, local drivers, and a points program that gives back on
              every order. We don&rsquo;t list ghost kitchens.
            </p>
          </div>
        </Reveal>

        {/* The one place the other spellings of the name belong. People hear
            "Taeam" before they see it, and search engines read it as a typo of
            "team", so this answers the question in plain words. Keep the
            variants here and in lib/structured-data only; repeating them
            elsewhere on the site reads as keyword stuffing. */}
        <Reveal>
          <section
            id="name"
            aria-labelledby="name-title"
            className="mt-12 border-l-2 border-gold pl-5 sm:pl-6"
          >
            <h2
              id="name-title"
              className="font-black uppercase tracking-tight text-2xl text-ink sm:text-3xl"
            >
              How do you say Taeam?
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink-soft">
              <p>
                <strong className="text-ink">Tay-em.</strong> The name comes
                from{" "}
                <span lang="ar" dir="rtl" style={{ fontFamily: "var(--font-arabic)" }}>
                  طعام
                </span>
                , the Arabic word for food. And no, it is not a typo of team.
              </p>
              <p>
                If you heard it before you saw it written, you might have typed
                Tayem, Taam or Ta&rsquo;am. Same place, same food. You found us.
              </p>
            </div>
          </section>
        </Reveal>

        <Divider className="my-12" />

        <Reveal>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { big: "Fully halal", small: "every kitchen, with nothing non-halal on site" },
              { big: "Edmonton", small: "born, built, and delivered here" },
              { big: "2026", small: "launching city-wide" },
            ].map((stat) => (
              <div key={stat.big}>
                <p className="font-black uppercase tracking-tight text-3xl text-ink">
                  {stat.big}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-mute">
                  {stat.small}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* "Starting where we live" needs to show the place. Full-bleed out of
            the max-w-3xl column so it reads as a break in the page, not a
            figure inside it. */}
        <Reveal>
          <div className="relative mt-14 aspect-[21/9] w-screen max-w-none -translate-x-1/2 left-1/2 overflow-hidden sm:aspect-[21/8]">
            <Image
              src="/about-city.webp"
              alt="A strip of small independent shopfronts on an Edmonton avenue at dusk in early spring"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14 rounded-xl bg-ink p-8 text-cream sm:p-10">
            <Rule className="w-10 text-gold" />
            <h2 className="mt-4 font-black uppercase tracking-tight text-2xl sm:text-3xl">
              Hungry already?
            </h2>
            <p className="mt-2 text-cream/75">
              {SEALED
                ? "We are signing our founding restaurants now. Join the waitlist and we will tell you when they open for orders."
                : "The founding restaurants are live. Come see who’s cooking."}
            </p>
            {SEALED ? (
              <JoinWaitlistButton className="mt-6 inline-block rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink">
                Join the waitlist
              </JoinWaitlistButton>
            ) : (
              <Link
                href={orderHref()}
                className="mt-6 inline-block rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink"
              >
                Browse restaurants
              </Link>
            )}
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
