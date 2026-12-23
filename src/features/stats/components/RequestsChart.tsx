"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import type { PeriodCount, Stats } from "../stats.types";

type Range = keyof Stats["requestsOverTime"];

const formatStart = (start: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(new Date(`${start}T00:00:00Z`));

// Short text for the axis, full text for the tooltip and the table
const RANGES: Record<Range, { label: string; subtitle: string; axis: (s: string) => string; full: (s: string) => string }> =
  {
    daily: {
      label: "Daily",
      subtitle: "Last 7 days",
      axis: (start) => formatStart(start, { weekday: "short" }),
      full: (start) => formatStart(start, { weekday: "long", day: "numeric", month: "short" }),
    },
    weekly: {
      label: "Weekly",
      subtitle: "Last 8 weeks, starting on Sunday",
      axis: (start) => formatStart(start, { day: "numeric", month: "short" }),
      full: (start) => `Week of ${formatStart(start, { day: "numeric", month: "short", year: "numeric" })}`,
    },
    monthly: {
      label: "Monthly",
      subtitle: "Last 12 months",
      axis: (start) => formatStart(start, { month: "short" }),
      full: (start) => formatStart(start, { month: "long", year: "numeric" }),
    },
  };

const RANGE_KEYS = Object.keys(RANGES) as Range[];

const formatCount = (count: number) => `${count} ${count === 1 ? "request" : "requests"}`;

// New donation requests per day, week or month
export const RequestsChart = ({ data }: { data: Stats["requestsOverTime"] }) => {
  const [range, setRange] = useState<Range>("daily");
  const { subtitle, axis, full } = RANGES[range];
  const periods = data[range];

  return (
    <section aria-labelledby="requests-chart" className="cs_card h-auto">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="requests-chart" className="cs_card_title">
            New donation requests
          </h2>
          <p className="text-sm">{subtitle}</p>
        </div>
        <div role="group" aria-label="Time range" className="flex rounded-xl bg-(--cs_muted_bg) p-1">
          {RANGE_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={range === key}
              onClick={() => setRange(key)}
              className={cn(
                "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                range === key ? "bg-(--cs_card_color) text-(--cs_heading_color) shadow-sm" : "hover:text-(--cs_heading_color)",
              )}
            >
              {RANGES[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* The table below gives screen readers the same numbers */}
      <div className="mt-6 h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          {/* key: a new range starts without the old tooltip */}
          <BarChart
            key={range}
            data={periods}
            margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            accessibilityLayer={false}
          >
            <CartesianGrid vertical={false} stroke="var(--cs_border_color)" />
            <XAxis
              dataKey="start"
              tickFormatter={axis}
              tickLine={false}
              axisLine={{ stroke: "var(--cs_border_color)" }}
              tick={{ fill: "var(--cs_body_color)", fontSize: 12 }}
            />
            <YAxis
              allowDecimals={false}
              width={32}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--cs_body_color)", fontSize: 12 }}
              // An empty chart still gets a sensible scale
              domain={[0, (max: number) => Math.max(max, 4)]}
            />
            <Tooltip
              cursor={{ fill: "var(--cs_muted_bg)" }}
              isAnimationActive={false}
              content={({ active, payload }) => {
                const period = payload?.[0]?.payload as PeriodCount | undefined;
                if (!active || !period) return null;
                return (
                  <div className="rounded-xl border border-(--cs_border_color) bg-(--cs_card_color) px-3 py-2 text-sm shadow-md">
                    <p className="font-semibold text-(--cs_heading_color)">{formatCount(period.count)}</p>
                    <p className="text-xs">{full(period.start)}</p>
                  </div>
                );
              }}
            />
            <Bar dataKey="count" fill="var(--chart-1)" maxBarSize={24} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <table className="sr-only">
        <caption>New donation requests, {subtitle}</caption>
        <tbody>
          {periods.map((period) => (
            <tr key={period.start}>
              <th scope="row">{full(period.start)}</th>
              <td>{formatCount(period.count)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
