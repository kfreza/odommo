// Donation dates and times are always Bangladesh time (UTC+6, no daylight saving), wherever the visitor is
const BD_OFFSET_MS = 6 * 60 * 60 * 1000;

// Today in Bangladesh as "2026-12-31", the format of <input type="date">
export const getTodayInBangladesh = () => new Date(Date.now() + BD_OFFSET_MS).toISOString().slice(0, 10);

// The server applies the same rule. A malformed date or time gives NaN, which is not "past".
export const isPastInBangladesh = (date: string, time: string) =>
  new Date(`${date}T${time}:00+06:00`).getTime() <= Date.now();

// "2026-12-31" → "31 Dec 2026"
export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );

// "16:30" → "4:30 PM"
export const formatTime = (time: string) =>
  new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(
    new Date(`2000-01-01T${time}:00Z`),
  );

// An API timestamp such as createdAt → "23 Dec 2026", the date it was in Bangladesh
export const formatTimestamp = (timestamp: string) =>
  formatDate(new Date(new Date(timestamp).getTime() + BD_OFFSET_MS).toISOString().slice(0, 10));
