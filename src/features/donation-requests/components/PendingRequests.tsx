"use client";

import { HeartHandshake } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { Pagination } from "@/components/shared/Pagination";
import { CardGridSkeleton } from "@/components/shared/Skeletons";
import { useLastPageRedirect, useListParams } from "@/hooks/useListParams";
import { cn } from "@/lib/utils";
import { usePendingRequests } from "../hooks/useDonationRequests";
import { PendingRequestCard } from "./PendingRequestCard";

const PAGE_SIZE = 9;
const NO_STATUSES: readonly never[] = []; // this list has page numbers but no status filter

export const PendingRequests = () => {
  const { page, getHref } = useListParams(NO_STATUSES);
  const { data, error, refetch, isPlaceholderData } = usePendingRequests({ page, limit: PAGE_SIZE });

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;
  useLastPageRedirect(!isPlaceholderData && total > 0 && page > totalPages, getHref({ page: totalPages }));

  if (!data) {
    return error ? <ErrorView error={error} retry={refetch} /> : <CardGridSkeleton label="Loading requests" />;
  }

  if (total === 0) {
    return (
      <Notice
        icon={HeartHandshake}
        title="Nobody is waiting for blood right now"
        message="There are no open requests. New ones will appear here as soon as they are made."
      />
    );
  }

  return (
    <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")} aria-busy={isPlaceholderData}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.data.map((request) => (
          <PendingRequestCard key={request.id} request={request} />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} getHref={(next) => getHref({ page: next })} />
    </div>
  );
};
