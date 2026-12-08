import Link from 'next/link';
import { ArrowLeft, DeviceMobile } from '@phosphor-icons/react/dist/ssr';
import { SEALED } from '@/lib/launch';
import { HELPLINE_DISPLAY, HELPLINE_HREF } from '@/lib/contact';

/**
 * Shared, read-only "open in app" skeleton used by every email deep-link path
 * (see backend/lib/email-templates/DEEP_LINKING.md). One URL, device-dependent
 * behavior: on a phone with the app installed the OS opens the app via Universal
 * Links / App Links before this page ever renders; on desktop or an uninstalled
 * device this page is the graceful fallback so the tap isn't a dead end.
 *
 * Stays a server component (no client JS) — it's a static skeleton + links.
 */

export type AppBrand = 'taeam' | 'tawsil' | 'merchant';

const BRANDS: Record<
  AppBrand,
  {
    label: string;
    appStore: string;
    playStore: string;
  }
> = {
  // Customer app — Taeam (gold).
  taeam: {
    label: 'Taeam',
    appStore: 'https://apps.apple.com/app/taeam',
    playStore: 'https://play.google.com/store/apps/details?id=com.taeam.taeam_app',
  },
  // Driver app — user-facing brand is Tawsil (gold, dark theme).
  tawsil: {
    label: 'Tawsil',
    appStore: 'https://apps.apple.com/app/tawsil',
    playStore: 'https://play.google.com/store/apps/details?id=com.taeam.taeam_driver',
  },
  // Restaurant merchant app.
  merchant: {
    label: 'Taeam for Restaurants',
    appStore: 'https://apps.apple.com/app/taeam-restaurant',
    playStore: 'https://play.google.com/store/apps/details?id=com.taeam.taeam_restaurant',
  },
};

export function AppFallback({
  brand,
  title,
  subtitle,
  deepLink,
  detail,
  contactEmail,
  showContact = false,
}: {
  brand: AppBrand;
  title: string;
  subtitle: string;
  /** Custom-scheme deep link, e.g. taeam://orders/123/track */
  deepLink: string;
  /** Optional small read-only context line (e.g. an order id). */
  detail?: string;
  /** Before launch, make "email us" the main button (the public has no app yet). */
  contactEmail?: string;
  /** Show the helpline and a link to /contact under the card (the help page). */
  showContact?: boolean;
}) {
  const b = BRANDS[brand];
  // Before launch the apps are not in the stores, so the store buttons would
  // land on "not found" pages. Only testers have the app.
  const emailFirst = SEALED && !!contactEmail;

  return (
    <main className="min-h-svh bg-cream font-sans text-ink antialiased">
      {/* NAV */}
      <nav className="flex items-center justify-between border-b border-black/5 bg-cream px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 text-sm font-bold text-ink transition-opacity hover:opacity-60"
        >
          <ArrowLeft className="h-4 w-4" weight="bold" />
          Back to Taeam
        </Link>
        <img src="/taeam-logo-square.jpg" alt="Taeam" className="h-9 w-9 rounded-full object-cover" />
      </nav>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-cream-line bg-white">
          <div className="p-7 sm:p-9">
            <DeviceMobile className="mb-4 h-7 w-7 text-gold-deep" weight="bold" />

            <p className="text-xs font-black uppercase tracking-[0.2em] text-gold-deep">
              {b.label}
            </p>
            <h1 className="mt-2 text-3xl font-black uppercase leading-[0.95] tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-mute">{subtitle}</p>

            {detail && (
              <p className="mt-4 inline-block max-w-full break-all rounded-md bg-black/5 px-3 py-1 font-mono text-xs text-ink-mute">
                {detail}
              </p>
            )}

            {emailFirst ? (
              <>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-black uppercase tracking-wide text-white transition-all hover:bg-black"
                >
                  Email us
                </a>
                <a
                  href={deepLink}
                  className="mt-3 flex items-center justify-center rounded-xl border border-black/10 bg-cream px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-gold hover:bg-white"
                >
                  Testing the app? Open it here
                </a>
              </>
            ) : (
              /* Open-in-app CTA (custom scheme) */
              <a
                href={deepLink}
                className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-black uppercase tracking-wide text-white transition-all hover:bg-black"
              >
                Open in the {b.label} app
              </a>
            )}

            {SEALED ? (
              <p className="mt-5 text-center text-xs text-ink-mute">
                The {b.label} app isn&apos;t in the App Store or Google Play yet.
                It will be when we open in Edmonton.
              </p>
            ) : (
              <>
                <p className="mt-5 text-center text-xs text-ink-mute">
                  Don&apos;t have the app yet? Get it below.
                </p>

                {/* Store links */}
                <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={b.appStore}
                    className="flex flex-1 items-center justify-center rounded-xl border border-black/10 bg-cream px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-gold hover:bg-white"
                  >
                    App Store
                  </a>
                  <a
                    href={b.playStore}
                    className="flex flex-1 items-center justify-center rounded-xl border border-black/10 bg-cream px-4 py-3 text-sm font-bold text-ink transition-colors hover:border-gold hover:bg-white"
                  >
                    Google Play
                  </a>
                </div>
              </>
            )}
          </div>
        </div>

        {showContact && (
          <p className="mx-auto mt-6 max-w-md text-center text-sm leading-relaxed text-ink-mute">
            Rather talk to a person? Call{' '}
            <a href={HELPLINE_HREF} className="font-bold text-ink underline decoration-ink/30 underline-offset-2">
              {HELPLINE_DISPLAY}
            </a>{' '}
            or{' '}
            <Link href="/contact" className="font-bold text-ink underline decoration-ink/30 underline-offset-2">
              send us a message
            </Link>
            .
          </p>
        )}

        {!emailFirst && (
          <p className="mx-auto mt-8 max-w-md text-center text-xs leading-relaxed text-ink-mute">
            If you have the {b.label} app installed on your phone, this link opens
            it automatically. This page is the fallback for desktop browsers and
            devices without the app.
          </p>
        )}
      </section>

      <div className="h-px bg-black/10" />
      <div className="py-6 text-center">
        <p className="text-xs uppercase tracking-wider text-ink-mute">
          © 2026 Taeam Technologies Inc.
        </p>
      </div>
    </main>
  );
}
