// PS4 rental pricing. Fixed tiers are exact; anything between is scaled
// linearly between the neighbouring anchor points and rounded to K5.
export const RENTAL_ANCHORS: ReadonlyArray<readonly [hours: number, kwacha: number]> = [
  [6, 80],
  [24, 120],
  [72, 350],
  [168, 700],
  [720, 1500],
];

export const MIN_RENTAL_HOURS = 6;
export const MAX_RENTAL_HOURS = 720;

/** Slider stops a customer can pick, in hours. */
export const RENTAL_STOPS = [6, 9, 12, 18, 24, 36, 48, 72, 96, 120, 144, 168, 240, 336, 504, 720] as const;

export function rentalPrice(hours: number): number {
  const h = Math.min(MAX_RENTAL_HOURS, Math.max(MIN_RENTAL_HOURS, hours));
  for (let i = 0; i < RENTAL_ANCHORS.length; i++) {
    const anchor = RENTAL_ANCHORS[i];
    if (!anchor) continue;
    const [ah, ap] = anchor;
    if (h === ah) return ap;
    const next = RENTAL_ANCHORS[i + 1];
    if (next && h > ah && h < next[0]) {
      const raw = ap + ((h - ah) / (next[0] - ah)) * (next[1] - ap);
      return Math.round(raw / 5) * 5;
    }
  }
  return 1500;
}

export function formatRentalDuration(hours: number): string {
  if (hours < 24) return `${hours} hours`;
  if (hours === 720) return "1 month";
  const d = hours / 24;
  if (Number.isInteger(d)) return d === 1 ? "24 hours" : d === 7 ? "7 days (1 week)" : d === 14 ? "14 days (2 weeks)" : `${d} days`;
  return `${Math.floor(d)} days ${hours % 24} hours`;
}
