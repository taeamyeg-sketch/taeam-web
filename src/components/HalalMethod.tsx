import { cn } from "@/lib/cn";
import type { Restaurant } from "@/lib/types";

/**
 * Halal details on a listing (2026-12-13 model, mirrors the app).
 *
 * Every kitchen on Taeam is fully halal: that written promise is the only
 * thing Taeam itself states about a restaurant. Slaughter method and stunning
 * are the restaurant's own details, shown only when the restaurant chose to
 * publish them (the database sends 'unknown' otherwise, and 'researching' is
 * never public). Unpublished means nothing is shown: no "not stated", no
 * "being confirmed", and never a review tier or verification badge.
 *
 * Every published method gets the same quiet pill so no method reads as more
 * or less halal than another.
 */

const METHOD_PILL: Record<string, string> = {
  hand_slaughtered: "Hand slaughtered",
  machine_slaughtered: "Machine slaughtered",
  mixed: "Mixed suppliers",
};

const STUNNING_LINE: Record<string, string> = {
  non_stunned: "not stunned",
  stunned_reversible: "reversible stun",
  stunned: "stunned",
  mixed: "mixed stunning practices",
};

/** Short pill label for a published slaughter method, else null. */
export function methodPillLabel(r: Restaurant): string | null {
  return (r.slaughter_type && METHOD_PILL[r.slaughter_type]) || null;
}

/**
 * One-line summary of the details the restaurant published, e.g.
 * "Hand slaughtered, not stunned". Null when it published neither.
 */
export function publishedHalalDetails(r: Restaurant): string | null {
  const parts: string[] = [];
  const method = r.slaughter_type && METHOD_PILL[r.slaughter_type];
  const stun = r.stunning_method && STUNNING_LINE[r.stunning_method];
  if (method) parts.push(method);
  if (stun) parts.push(parts.length ? stun : stun[0].toUpperCase() + stun.slice(1));
  return parts.length ? parts.join(", ") : null;
}

/** The published method as a quiet pill. Renders nothing if unpublished. */
export function MethodPill({
  restaurant,
  className,
}: {
  restaurant: Restaurant;
  className?: string;
}) {
  const label = methodPillLabel(restaurant);
  if (!label) return null;
  return (
    <span
      title={`Shared by ${restaurant.name}`}
      className={cn(
        "inline-flex items-center rounded-full border border-cream-line bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink-mute",
        className,
      )}
    >
      {label}
    </span>
  );
}
