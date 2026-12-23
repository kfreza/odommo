"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClipboardPlus, SearchX } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { PageLoader } from "@/components/shared/PageLoader";
import { Pagination } from "@/components/shared/Pagination";
import { STATUS_LABELS } from "@/components/shared/StatusBadge";
import { cn } from "@/lib/utils";
import { useMyDonationRequests } from "../hooks/useDonationRequests";
import { useRequestListParams } from "../hooks/useRequestListParams";
import { RequestTable } from "./RequestTable";
import { StatusFilter } from "./StatusFilter";

const PAGE_SIZE = 10;

export const MyRequests = () => {
  const router = useRouter();
  const { status, page, getHref } = useRequestListParams();
  const { data, error, refetch, isPlaceholderData } = useMyDonationRequests({ status, page, limit: PAGE_SIZE });

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;

  // Happens after deleting the only request on the last page, or with a made-up page number in the URL
  const isPastLastPage = !isPlaceholderData && total > 0 && page > totalPages;
  const lastPageHref = getHref({ status, page: totalPages });
  useEffect(() => {
    if (isPastLastPage) router.replace(lastPageHref);
  }, [isPastLastPage, lastPageHref, router]);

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
      <StatusFilter status={status} getHref={getHref} />
      {renderList()}
    </>
  );
};
