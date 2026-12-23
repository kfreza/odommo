import Link from "next/link";
import { STATUS_LABELS } from "@/components/shared/StatusBadge";
import { formatNumber } from "@/lib/format";
import type { Stats } from "../stats.types";

// How many requests have each status; every row opens that filtered list
export const StatusBreakdown = ({ data }: { data: Stats["requestsByStatus"] }) => {
  const largest = Math.max(...data.map((item) => item.count), 1);

  return (
    <section aria-labelledby="status-breakdown" className="cs_card h-auto">
      <h2 id="status-breakdown" className="cs_card_title">
        Requests by status
      </h2>
      <p className="text-sm">All time</p>
      <ul className="mt-5 space-y-2">
        {data.map(({ status, count }) => (
          <li key={status}>
            <Link
              href={`/dashboard/all-blood-donation-request?status=${status}`}
              className="-mx-3 block rounded-xl px-3 py-2 transition-colors hover:bg-(--cs_muted_bg)"
            >
              <span className="flex justify-between text-sm">
                <span>{STATUS_LABELS[status]}</span>
                <span className="font-semibold text-(--cs_heading_color)">{formatNumber(count)}</span>
              </span>
              <span className="mt-2 block h-2" aria-hidden="true">
                {count > 0 && (
                  <span
                    className="block h-full min-w-1 rounded-r bg-(--chart-1)"
                    style={{ width: `${(count / largest) * 100}%` }}
                  />
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
