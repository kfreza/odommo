"use client";

import { Hourglass, Info } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { PageLoader } from "@/components/shared/PageLoader";
import { formatTimestamp } from "@/lib/date";
import { useMyApplication } from "../hooks/useVolunteer";
import { VolunteerForm } from "./VolunteerForm";

export const BecomeVolunteer = () => {
  // `null` is a real answer (never applied), so only `undefined` means "still loading"
  const { data: application, error, refetch } = useMyApplication();

  if (application === undefined) {
    return error ? <ErrorView error={error} retry={refetch} /> : <PageLoader label="Loading your application" />;
  }

  if (application?.status === "pending") {
    return (
      <Notice
        icon={Hourglass}
        title="Your application is being reviewed"
        message={`You applied on ${formatTimestamp(application.createdAt)}. An admin will look at it soon, and your dashboard will change once you are approved.`}
      />
    );
  }

  return (
    <>
      {application?.status === "rejected" && (
        <p className="mb-6 flex max-w-2xl items-start gap-2 rounded-xl bg-(--cs_muted_bg) p-4 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-(--cs_primary_color)" />
          Your application was not accepted on {formatTimestamp(application.updatedAt)}. You are welcome to apply again.
        </p>
      )}
      <VolunteerForm />
    </>
  );
};
