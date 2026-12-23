// Donation dates and times are always Bangladesh time (UTC+6, no daylight saving), wherever the visitor is
const BD_OFFSET_MS = 6 * 60 * 60 * 1000;

// Today in Bangladesh as "2026-12-31", the format of <input type="date">
export const getTodayInBangladesh = () => new Date(Date.now() + BD_OFFSET_MS).toISOString().slice(0, 10);

// The server applies the same rule. A malformed date or time gives NaN, which is not "past".
export const isPastInBangladesh = (date: string, time: string) =>
  new Date(`${date}T${time}:00+06:00`).getTime() <= Date.now();
