"use client";

import { Check, Clock, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { getErrorMessage } from "@/lib/api-client";
import { formatTimestamp } from "@/lib/date";
import { cn } from "@/lib/utils";
import { useReviewApplication } from "../hooks/useVolunteer";
import type { ReviewStatus } from "../volunteer.api";
import {
  AVAILABILITY_LABELS,
  VOLUNTEER_STATUS_LABELS,
  type VolunteerApplication,
  type VolunteerStatus,
} from "../volunteer.types";

const STATUS_CLASSES: Record<VolunteerStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-slate-200 text-slate-700",
};

export const ApplicationCard = ({ application }: { application: VolunteerApplication }) => {
  const { mutateAsync: reviewApplication } = useReviewApplication();
  const { id, name, email, reason, availability, status, createdAt } = application;

  const review = async (next: ReviewStatus) => {
    try {
      await reviewApplication({ id, status: next });
      toast.success(next === "approved" ? `${name} is now a volunteer.` : `The application from ${name} was rejected.`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <article className="cs_card gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="cs_card_title break-words">{name}</h2>
          <p className="text-xs break-all">{email}</p>
        </div>
        <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", STATUS_CLASSES[status])}>
          {VOLUNTEER_STATUS_LABELS[status]}
        </span>
      </div>
      <p className="text-sm break-words whitespace-pre-line">{reason}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-xs">
          <Clock className="size-3.5 text-(--cs_primary_color)" />
          {AVAILABILITY_LABELS[availability]} · applied {formatTimestamp(createdAt)}
        </p>
        {status === "pending" && (
          <div className="flex gap-2">
            <ConfirmDialog
              trigger={
                <button type="button" className="cs_btn_small text-green-800 hover:border-green-700">
                  <Check className="size-3.5" /> Approve
                </button>
              }
              title={`Make ${name} a volunteer?`}
              description={`${name} will see all donation requests and can update their status.`}
              confirmLabel="Yes, approve"
              onConfirm={() => review("approved")}
            />
            <ConfirmDialog
              trigger={
                <button type="button" className="cs_btn_small text-red-700 hover:border-red-700">
                  <X className="size-3.5" /> Reject
                </button>
              }
              title={`Reject the application from ${name}?`}
              description={`${name} stays a donor and can apply again later.`}
              confirmLabel="Yes, reject"
              onConfirm={() => review("rejected")}
            />
          </div>
        )}
      </div>
    </article>
  );
};
