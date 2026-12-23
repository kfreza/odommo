"use client";

import { SearchX } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { Pagination } from "@/components/shared/Pagination";
import { TableSkeleton } from "@/components/shared/Skeletons";
import { StatusFilter } from "@/components/shared/StatusFilter";
import { USER_STATUSES } from "@/constants";
import { useLastPageRedirect, useListParams } from "@/hooks/useListParams";
import { cn } from "@/lib/utils";
import { useUsers } from "../hooks/useUsers";
import { USER_STATUS_LABELS, UserTable } from "./UserTable";

const PAGE_SIZE = 10;

export const AllUsers = ({ currentUserId }: { currentUserId: string }) => {
  const { status, page, getHref } = useListParams(USER_STATUSES);
  const { data, error, refetch, isPlaceholderData } = useUsers({ status, page, limit: PAGE_SIZE });

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;
  useLastPageRedirect(!isPlaceholderData && total > 0 && page > totalPages, getHref({ status, page: totalPages }));

  const renderList = () => {
    if (!data) {
      return error ? <ErrorView error={error} retry={refetch} /> : <TableSkeleton label="Loading users" />;
    }
    if (total === 0) {
      return <Notice icon={SearchX} title="No users found" message="No users have this status. Try another filter." />;
    }
    return (
      <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")} aria-busy={isPlaceholderData}>
        <p className="mb-3 text-sm">
          {total} {total === 1 ? "user" : "users"}
        </p>
        <UserTable users={data.data} currentUserId={currentUserId} />
        <Pagination page={page} totalPages={totalPages} getHref={(next) => getHref({ status, page: next })} />
      </div>
    );
  };

  return (
    <>
      <StatusFilter statuses={USER_STATUSES} labels={USER_STATUS_LABELS} selected={status} getHref={getHref} />
      {renderList()}
    </>
  );
};
