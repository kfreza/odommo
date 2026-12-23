"use client";

import Link from "next/link";
import { ArrowRight, ClipboardPlus } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { TableSkeleton } from "@/components/shared/Skeletons";
import { useDonationRequests } from "../hooks/useDonationRequests";
import { RequestTable } from "./RequestTable";

const RECENT_COUNT = 3;

// The user's three newest requests on the dashboard home
export const RecentRequests = () => {
  const { data, error, refetch } = useDonationRequests("my", { page: 1, limit: RECENT_COUNT });

  if (!data) {
    return error ? <ErrorView error={error} retry={refetch} /> : <TableSkeleton label="Loading your requests" count={RECENT_COUNT} />;
  }

  if (data.data.length === 0) {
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
    <section aria-labelledby="recent-requests">
      <h2 id="recent-requests" className="mb-4 font-heading text-lg font-semibold text-(--cs_heading_color)">
        Your recent requests
      </h2>
      <RequestTable requests={data.data} canManage />
      <Link href="/dashboard/my-donation-requests" className="cs_btn cs_btn_style_3 mt-6">
        View my all requests <ArrowRight className="size-4" />
      </Link>
    </section>
  );
};
