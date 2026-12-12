/** Rental dates are Kitwe local time, UTC+2, regardless of visitor timezone. */
export function rentalEnd(date: string, time: string, hours: number): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return null;
  const start = new Date(`${date}T${time}:00+02:00`);
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(hours) || hours < 6 || hours > 720)
    return null;
  return new Date(start.getTime() + hours * 3600000).toISOString();
}
export function formatRentalEnd(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lusaka",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}
