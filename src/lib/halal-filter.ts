import type { Restaurant } from "./types";

/**
 * The halal-detail filter, mirrored from the app's home filter sheet:
 * slaughter method plus an optional stunning refinement.
 *
 * Every kitchen on Taeam is fully halal, so this never ranks or grades
 * kitchens. Method and stunning are the restaurant's own details, sent only
 * when the restaurant chose to publish them (the database returns 'unknown'
 * otherwise, and 'researching' is never public). A method filter therefore
 * shows only restaurants that share that detail. There is no
 * "Taeam Verified only" switch (2026-12-13): verification_status is not used
 * to filter or rank anything in public.
 */
export interface HalalFilter {
  slaughter: string | null; // hand_slaughtered | machine_slaughtered | mixed
  stunning: string | null; // non_stunned | stunned_reversible | stunned
}

export const EMPTY_HALAL_FILTER: HalalFilter = {
  slaughter: null,
  stunning: null,
};

export function hasHalalFilter(f: HalalFilter): boolean {
  return f.slaughter != null || f.stunning != null;
}

export function halalFilterCount(f: HalalFilter): number {
  return (f.slaughter ? 1 : 0) + (f.stunning ? 1 : 0);
}

export function applyHalalFilter(
  list: Restaurant[],
  f: HalalFilter,
): Restaurant[] {
  let out = list;
  if (f.slaughter) out = out.filter((r) => r.slaughter_type === f.slaughter);
  if (f.stunning) out = out.filter((r) => r.stunning_method === f.stunning);
  return out;
}
