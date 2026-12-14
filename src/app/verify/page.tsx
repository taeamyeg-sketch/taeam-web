import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Eyebrow } from "@/components/Eyebrow";

/**
 * Where a printed wall-certificate QR (/verify?no=TV-0001) used to land.
 *
 * Retired 2026-12-13. Taeam no longer issues halal certificates: a
 * per-restaurant "verified" record made Taeam a halal authority, which the
 * founder decided against (see /how-we-verify for the model). The public view
 * behind the old lookup (halal_verification_public) held no records when this
 * was retired, so the lookup and its component were removed rather than left
 * showing a Taeam verdict.
 *
 * The route still returns 200 on purpose, so any printed QR that exists lands
 * on an honest explanation instead of a 404. The ?no= parameter is ignored.
 */
export const metadata: Metadata = {
  title: "Taeam no longer issues halal certificates",
  description:
    "Taeam does not certify or verify restaurants' halal status, and no longer issues certificates. Every restaurant on Taeam is a fully halal kitchen by its own written promise.",
  robots: { index: false, follow: true },
};

export default function VerifyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 pb-24 pt-10 sm:pt-16">
        <Eyebrow>Halal certificates</Eyebrow>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Taeam no longer issues halal certificates.
        </h1>
        <div className="mt-4 max-w-xl space-y-4 leading-relaxed text-ink-mute">
          <p>
            Taeam is not a halal certifier, and we do not verify, grade or rule
            on any restaurant&apos;s halal status. So we have stopped issuing
            certificates, and there are no records to look up here.
          </p>
          <p>
            Every restaurant on Taeam is a fully halal kitchen. It promises us
            in writing that everything it serves is halal, and that no
            non-halal meat is prepared, stored or handled on its premises. If a
            restaurant shares more, like its slaughter method or its certifier,
            that detail comes from the restaurant.
          </p>
          <p>
            If you saw a Taeam certificate on a wall, please don&apos;t treat it
            as a halal certification. If a detail matters to you, ask the
            restaurant or its certifier.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/how-we-verify"
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-ink"
          >
            How halal works on Taeam
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-gold-deep"
          >
            Questions? Contact us
            <span aria-hidden>→</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
