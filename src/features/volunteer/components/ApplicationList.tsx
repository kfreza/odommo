"use client";

import { Inbox } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { Pagination } from "@/components/shared/Pagination";
import { CardGridSkeleton } from "@/components/shared/Skeletons";
import { StatusFilter } from "@/components/shared/StatusFilter";
import { useLastPageRedirect, useListParams } from "@/hooks/useListParams";
import { cn } from "@/lib/utils";
import { useApplications } from "../hooks/useVolunteer";
import { VOLUNTEER_STATUS_LABELS, VOLUNTEER_STATUSES } from "../volunteer.types";
import { ApplicationCard } from "./ApplicationCard";

const PAGE_SIZE = 10;

export const ApplicationList = () => {
  const { status, page, getHref } = useListParams(VOLUNTEER_STATUSES);
  const { data, error, refetch, isPlaceholderData } = useApplications({ status, page, limit: PAGE_SIZE });

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;
  useLastPageRedirect(!isPlaceholderData && total > 0 && page > totalPages, getHref({ status, page: totalPages }));

  const renderList = () => {
    if (!data) {
      return error ? <ErrorView error={error} retry={refetch} /> : <CardGridSkeleton label="Loading applications" count={4} className="sm:grid-cols-2" />;
    }
    if (total === 0) {
      return (
        <Notice
          icon={Inbox}
          title={status ? `No ${VOLUNTEER_STATUS_LABELS[status].toLowerCase()} applications` : "No applications yet"}
          message="When a donor asks to become a volunteer, you can approve or reject it here."
        />
      );
    }
    return (
      <div className={cn("@container transition-opacity", isPlaceholderData && "opacity-60")} aria-busy={isPlaceholderData}>
        <div className="grid gap-4 @3xl:grid-cols-2">
          {data.data.map((application) => (
            <ApplicationCard key={application.id} application={application} />
          ))}
        </div>
        <Pagination page={page} totalPages={totalPages} getHref={(next) => getHref({ status, page: next })} />
      </div>
    );
  };

  return (
    <>
      <StatusFilter
        statuses={VOLUNTEER_STATUSES}
        labels={VOLUNTEER_STATUS_LABELS}
        selected={status}
        getHref={getHref}
      />
      {renderList()}
    </>
  );
};
