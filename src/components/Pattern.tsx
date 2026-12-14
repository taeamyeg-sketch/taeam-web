import { cn } from "@/lib/cn";

/**
 * The affirmation mark: a check inside a ring.
 *
 * This replaced the old khatam (eight-pointed star), which was not legible as
 * anything at badge size.
 *
 * Use it only beside something that has actually been affirmed, such as a
 * kitchen's written promise that it is fully halal. Never use it as a
 * per-restaurant "verified" badge, tier or seal: since 2026-12-13 Taeam does
 * not verify, certify or grade halal in public. For decoration, use <Rule>.
 */
export function Seal({
  className,
  strokeWidth = 1.6,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M7.6 12.3 L10.6 15.3 L16.4 9"
        stroke="currentColor"
        strokeWidth={strokeWidth * 1.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The decorative accent: a short gold rule.
 *
 * Everywhere the khatam was pure ornament (footer, error pages, section
 * intros), a rule carries the same weight without pretending to be a symbol.
 * Width comes from the caller so it can sit inline in a text row or stand
 * alone above a heading.
 */
export function Rule({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block h-px w-6 shrink-0 bg-current", className)}
    />
  );
}

/** A hairline section divider, broken by a short gold segment at its centre. */
export function Divider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-4", className)}>
      <span className="h-px flex-1 bg-cream-line" />
      <span className="h-px w-10 bg-gold" />
      <span className="h-px flex-1 bg-cream-line" />
    </div>
  );
}
