"use client";

import Link from "next/link";
import { ClipboardPlus, SearchX } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { PageLoader } from "@/components/shared/PageLoader";
import { Pagination } from "@/components/shared/Pagination";
import { STATUS_LABELS } from "@/components/shared/StatusBadge";
import { StatusFilter } from "@/components/shared/StatusFilter";
import { DONATION_STATUSES } from "@/constants";
import { useLastPageRedirect, useListParams } from "@/hooks/useListParams";
import { cn } from "@/lib/utils";
import { useMyDonationRequests } from "../hooks/useDonationRequests";
import { RequestTable } from "./RequestTable";

const PAGE_SIZE = 10;

export const MyRequests = () => {
  const { status, page, getHref } = useListParams(DONATION_STATUSES);
  const { data, error, refetch, isPlaceholderData } = useMyDonationRequests({ status, page, limit: PAGE_SIZE });

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;
  useLastPageRedirect(!isPlaceholderData && total > 0 && page > totalPages, getHref({ status, page: totalPages }));

  const renderList = () => {
    if (!data) {
      return error ? <ErrorView error={error} retry={refetch} /> : <PageLoader label="Loading your requests" />;
    }
    if (total === 0 && status) {
      return (
        <Notice
          icon={SearchX}
          title={`No ${STATUS_LABELS[status].toLowerCase()} requests`}
          message="You have no requests with this status. Try another filter."
        />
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
        <RequestTable requests={data.data} canManage />
        <Pagination page={page} totalPages={totalPages} getHref={(next) => getHref({ status, page: next })} />
      </div>
    );
  };

  return (
    <>
      <StatusFilter statuses={DONATION_STATUSES} labels={STATUS_LABELS} selected={status} getHref={getHref} />
      {renderList()}
    </>
  );
};
