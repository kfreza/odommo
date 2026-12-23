import type { DonationStatus } from "@/constants";

// `start` is the first day of the day, week or month, as YYYY-MM-DD
export type PeriodCount = { start: string; count: number };

export type Stats = {
  totals: { donors: number; requests: number; funding: number };
  requestsByStatus: { status: DonationStatus; count: number }[];
  requestsOverTime: Record<"daily" | "weekly" | "monthly", PeriodCount[]>;
};
