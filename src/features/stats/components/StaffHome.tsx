"use client";

import { Droplets, HandCoins, Users } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { StatsSkeleton } from "@/components/shared/Skeletons";
import { formatNumber, formatTaka } from "@/lib/format";
import { useStats } from "../hooks/useStats";
import { RequestsChart } from "./RequestsChart";
import { StatCard } from "./StatCard";
import { StatusBreakdown } from "./StatusBreakdown";

// Dashboard home for admins and volunteers
export const StaffHome = () => {
  const { data, error, refetch } = useStats();

  if (!data) {
    return error ? <ErrorView error={error} retry={refetch} /> : <StatsSkeleton label="Loading statistics" />;
  }

  const { totals, requestsByStatus, requestsOverTime } = data;

  return (
    <div className="@container space-y-6">
      <div className="grid gap-4 @2xl:grid-cols-3 @4xl:gap-6">
        <StatCard icon={Users} value={formatNumber(totals.donors)} title="Total donors" />
        <StatCard icon={HandCoins} value={formatTaka(totals.funding)} title="Total funding" />
        <StatCard icon={Droplets} value={formatNumber(totals.requests)} title="Total donation requests" />
      </div>
      <div className="grid items-start gap-6 @4xl:grid-cols-[1.8fr_1fr]">
        <RequestsChart data={requestsOverTime} />
        <StatusBreakdown data={requestsByStatus} />
      </div>
    </div>
  );
};
