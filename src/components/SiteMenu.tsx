"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Basket,
  CaretDown,
  Storefront,
  Robot,
  BookOpenText,
  Car,
  Coins,
  Gift,
  Info,
  EnvelopeSimple,
  type Icon,
} from "@phosphor-icons/react";
import { Eyebrow } from "@/components/Eyebrow";
import { cn } from "@/lib/cn";
import { SEALED, WAITLIST_HREF, isSealedPath } from "@/lib/launch";
import { useWaitlistOffer } from "@/lib/waitlist-offer";
import { openWaitlist } from "@/lib/waitlist-modal";

interface HubLink {
  href: string;
  label: string;
  desc: string;
  icon: Icon;
}

// The taeam.ca universe, surfaced from the logo. Order food first, then the
// surfaces that make Taeam more than a delivery app.
const HUB: HubLink[] = [
  { href: "/restaurants", label: "Order food", desc: "Halal kitchens near you", icon: Storefront },
  { href: "/grocery", label: "Grocery", desc: "Checked halal groceries, soon", icon: Basket },
  { href: "/arbaab", label: "Arbaab", desc: "Taeam's food assistant", icon: Robot },
  { href: "/halal", label: "The halal gap", desc: "Why the label is not enough", icon: BookOpenText },
  { href: "/drive", label: "Drive with Tawsil", desc: "Earn on your schedule", icon: Car },
  { href: "/rewards", label: "Rewards & Plus", desc: "Points and flat delivery", icon: Coins },
  { href: "/refer", label: "Refer a friend", desc: "1,000 points each", icon: Gift },
  { href: "/about", label: "Our story", desc: "Halal made the whole point", icon: Info },
  { href: "/contact", label: "Contact", desc: "Call, email or write to us", icon: EnvelopeSimple },
];

// While sealed, drop the surfaces that need a live ordering account and lead
// with the waitlist instead of "Order food".
const WAITLIST_ITEM: HubLink = {
  href: WAITLIST_HREF,
  label: "Join the waitlist",
  desc: "50% off + 3,000 points at launch",
  icon: Gift,
};
const MENU_ITEMS: HubLink[] = SEALED
  ? [WAITLIST_ITEM, ...HUB.filter((item) => !isSealedPath(item.href))]
  : HUB;

/**
 * The logo doubles as the site's hub. Clicking it drops an animated panel with
 * every Taeam surface — the connective tissue that makes the site feel like a
 * home, not a bare ordering page. Cream panel in every context; the trigger
 * inverts white when floating over a dark hero.
 */
export function SiteMenu({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  // The 50% closes at the 150th signup; after that the item says points only.
  const { promoOpen } = useWaitlistOffer();
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    // Escape closes and hands focus back to the logo button. The panel goes
    // `invisible` on close, so focus left inside it would otherwise drop to
    // the top of the page.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        ref={trigger}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Taeam menu"
        className="group flex items-center gap-1 rounded-2xl px-2 py-1.5"
      >
        <Image
          src="/logo-mark.png"
          alt="Taeam"
          width={44}
          height={50}
          priority
          className={cn(
            "h-10 w-auto ease-[cubic-bezier(0.22,1,0.36,1)]",
            light && "invert",
          )}
        />
        <CaretDown
          weight="bold"
          className={cn(
            "h-4 w-4 transition-transform duration-300",
            open ? "rotate-180" : "",
            light ? "text-white/80" : "text-ink-mute",
          )}
        />
      </button>

      {/* Panel, kept mounted so it can fade both in and out. It is the first
          text in every page's HTML and its rows have no spaces between them,
          so Google was quoting it as the search snippet ("ArbaabTaeam's food
          assistant * The halal gapWhy..."). data-nosnippet keeps it out. */}
      <div
        data-nosnippet
        className={cn(
          "absolute left-0 top-full z-50 mt-2 max-h-[calc(100dvh-6.5rem)] w-[min(92vw,520px)] origin-top-left overflow-y-auto overscroll-contain rounded-2xl border border-cream-line bg-cream p-3 shadow-card transition-opacity duration-150",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="px-3 pb-2 pt-1">
          <Eyebrow>Explore Taeam</Eyebrow>
        </div>

        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {MENU_ITEMS.map((item) => {
            const rowClass =
              "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-cream-deep";
            const inner = (
              <>
                <item.icon
                  weight="regular"
                  className="h-5 w-5 shrink-0 text-gold-deep transition-colors group-hover:text-ink"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-black uppercase tracking-tight text-ink">
                    {item.label}
                  </span>
                  <span className="block truncate text-xs text-ink-mute">
                    {item === WAITLIST_ITEM && !promoOpen
                      ? "3,000 points at launch"
                      : item.desc}
                  </span>
                </span>
              </>
            );
            // The waitlist entry opens the modal instead of navigating.
            if (item.href === WAITLIST_HREF) {
              return (
                <button
                  key={item.href}
                  onClick={() => {
                    setOpen(false);
                    openWaitlist();
                  }}
                  className={cn(rowClass, "w-full")}
                >
                  {inner}
                </button>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={rowClass}
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
