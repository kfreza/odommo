"use client";

import Link from "next/link";
import { ClipboardPlus, HeartHandshake, SearchX } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { Pagination } from "@/components/shared/Pagination";
import { TableSkeleton } from "@/components/shared/Skeletons";
import { STATUS_LABELS } from "@/components/shared/StatusBadge";
import { StatusFilter } from "@/components/shared/StatusFilter";
import { DONATION_STATUSES, type DonationStatus } from "@/constants";
import { useLastPageRedirect, useListParams } from "@/hooks/useListParams";
import { cn } from "@/lib/utils";
import type { RequestScope } from "../donation-requests.api";
import { useDonationRequests } from "../hooks/useDonationRequests";
import { RequestTable } from "./RequestTable";

const PAGE_SIZE = 10;
// A request with a donor is no longer pending
const DONATED_STATUSES = DONATION_STATUSES.filter((status) => status !== "pending");

type RequestListProps = {
  scope: RequestScope;
  // Edit and delete; without it only the status can be changed
  canManage?: boolean;
};

// Filtered, paged list for the "my requests", "my donations" and "all requests" pages
export const RequestList = ({ scope, canManage = false }: RequestListProps) => {
  const isDonorView = scope === "donations";
  const statuses = isDonorView ? DONATED_STATUSES : DONATION_STATUSES;
  const { status, page, getHref } = useListParams<DonationStatus>(statuses);
  const { data, error, refetch, isPlaceholderData } = useDonationRequests(scope, { status, page, limit: PAGE_SIZE });

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;
  useLastPageRedirect(!isPlaceholderData && total > 0 && page > totalPages, getHref({ status, page: totalPages }));

  const renderList = () => {
    if (!data) {
      return error ? <ErrorView error={error} retry={refetch} /> : <TableSkeleton label="Loading requests" />;
    }
    if (total === 0 && status) {
      return (
        <Notice
          icon={SearchX}
          title={`No ${STATUS_LABELS[status].toLowerCase()} requests`}
          message="Nothing has this status right now. Try another filter."
        />
      );
    }
    if (total === 0 && scope === "all") {
      return (
        <Notice
          icon={ClipboardPlus}
          title="No donation requests yet"
          message="Requests from every user will appear here."
        />
      );
    }
    if (total === 0 && isDonorView) {
      return (
        <Notice
          icon={HeartHandshake}
          title="You have not donated through Odommo yet"
          message="Find someone who needs your blood group and offer to help. Their request will then appear here."
        >
          <Link href="/donation-requests" className="cs_btn cs_btn_style_1">
            Find requests
          </Link>
        </Notice>
      );
    }
    if (total === 0) {
      return (
        <Notice
          icon={ClipboardPlus}
          title="You have no donation requests yet"
          message="When you or someone you know needs blood, create a request and donors nearby will see it."
        >
          <Link href="/dashboard/create-donation-request" className="cs_btn cs_btn_style_1">
            Create a request
          </Link>
        </Notice>
      );
    }
    return (
      // The old page stays visible, slightly faded, while the next one loads
      <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")} aria-busy={isPlaceholderData}>
        <p className="mb-3 text-sm">
          {total} {total === 1 ? "request" : "requests"}
        </p>
        <RequestTable requests={data.data} canManage={canManage} isDonorView={isDonorView} />
        <Pagination page={page} totalPages={totalPages} getHref={(next) => getHref({ status, page: next })} />
      </div>
    );
  };

  return (
    <>
      <StatusFilter statuses={statuses} labels={STATUS_LABELS} selected={status} getHref={getHref} />
      {renderList()}
    </>
  );
};
