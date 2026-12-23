"use client";

import { HandCoins } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { Pagination } from "@/components/shared/Pagination";
import { TableSkeleton } from "@/components/shared/Skeletons";
import { useLastPageRedirect, useListParams } from "@/hooks/useListParams";
import { formatTimestamp } from "@/lib/date";
import { formatTaka } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useFundings } from "../hooks/useFunding";

const PAGE_SIZE = 10;
const NO_STATUSES: readonly never[] = []; // this list has page numbers but no status filter

export const FundingList = () => {
  const { page, getHref } = useListParams(NO_STATUSES);
  const { data, error, refetch, isPlaceholderData } = useFundings({ page, limit: PAGE_SIZE });

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;
  useLastPageRedirect(!isPlaceholderData && total > 0 && page > totalPages, getHref({ page: totalPages }));

  if (!data) {
    return error ? <ErrorView error={error} retry={refetch} /> : <TableSkeleton label="Loading funds" />;
  }

  if (total === 0) {
    return (
      <Notice
        icon={HandCoins}
        title="No funds yet"
        message="Be the first to support Odommo. Every taka helps us reach more donors."
      />
    );
  }

  return (
    <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")} aria-busy={isPlaceholderData}>
      <div className="overflow-x-auto rounded-2xl border border-(--cs_border_color) bg-(--cs_card_color)">
        <table className="cs_table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Amount</th>
              <th scope="col">Date</th>
            </tr>
          </thead>
          <tbody>
            {data.data.map((funding) => (
              <tr key={funding.id}>
                <td className="font-semibold break-words text-(--cs_heading_color)">{funding.userName}</td>
                <td className="whitespace-nowrap">{formatTaka(funding.amount)}</td>
                <td className="whitespace-nowrap">{formatTimestamp(funding.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} getHref={(next) => getHref({ page: next })} />
    </div>
  );
};
