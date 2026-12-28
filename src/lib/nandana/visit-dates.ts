/** The weekday each kind of visit falls on. Video calls have no fixed day. */
const WEEKDAY: Record<string, number> = { saturday_morning: 6, saturday_afternoon: 6, sunday_morning: 0 };

const INDIA_OFFSET_MS = 330 * 60_000;

/** The next such day after today in India, like "Sat, 2 Jan". Empty for calls. */
export function visitDate(kind: string, now: Date = new Date()): string {
  const weekday = WEEKDAY[kind];
  if (weekday === undefined) return "";
  const day = new Date(now.getTime() + INDIA_OFFSET_MS);
  day.setUTCDate(day.getUTCDate() + (((weekday - day.getUTCDay() + 7) % 7) || 7));
  return new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(day);
}
