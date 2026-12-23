"use client";

import Link from "next/link";
import { Ban, CircleCheck, Eye, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { getErrorMessage } from "@/lib/api-client";
import type { DonationRequest } from "../donation-requests.types";
import { useDeleteDonationRequest, useUpdateDonationStatus } from "../hooks/useDonationRequests";

// Done and Cancel, only while a donor is on the way
export const StatusActions = ({ request }: { request: DonationRequest }) => {
  const { mutateAsync: updateStatus } = useUpdateDonationStatus();

  if (request.status !== "inprogress") return null;

  const changeStatus = async (status: "done" | "canceled") => {
    try {
      await updateStatus({ id: request.id, status });
      toast.success(status === "done" ? "Marked as done. Thank you!" : "The request has been canceled.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="flex gap-2">
      <ConfirmDialog
        trigger={
          <button type="button" className="cs_btn_small text-green-800 hover:border-green-700">
            <CircleCheck className="size-3.5" /> Done
          </button>
        }
        title="Was the blood donated?"
        description={`This closes the request for ${request.recipientName}. It cannot be reopened.`}
        confirmLabel="Yes, mark as done"
        onConfirm={() => changeStatus("done")}
      />
      <ConfirmDialog
        trigger={
          <button type="button" className="cs_btn_small text-red-700 hover:border-red-700">
            <Ban className="size-3.5" /> Cancel
          </button>
        }
        title="Cancel this request?"
        description={`This closes the request for ${request.recipientName}. It cannot be reopened.`}
        confirmLabel="Yes, cancel it"
        onConfirm={() => changeStatus("canceled")}
      />
    </div>
  );
};

type RowActionsProps = {
  request: DonationRequest;
  // Owners and admins; volunteers can only view
  canManage: boolean;
};

// View, Edit and Delete
export const RowActions = ({ request, canManage }: RowActionsProps) => {
  const { mutateAsync: deleteRequest } = useDeleteDonationRequest();
  const isClosed = request.status === "done" || request.status === "canceled";

  const handleDelete = async () => {
    try {
      await deleteRequest(request.id);
      toast.success("The request has been deleted.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="flex gap-2">
      <Link href={`/donation-requests/${request.id}`} className="cs_icon_btn size-9" aria-label="View" title="View">
        <Eye className="size-4" />
      </Link>
      {canManage && !isClosed && (
        <Link
          href={`/dashboard/edit-donation-request/${request.id}`}
          className="cs_icon_btn size-9"
          aria-label="Edit"
          title="Edit"
        >
          <Pencil className="size-4" />
        </Link>
      )}
      {canManage && (
        <ConfirmDialog
          trigger={
            <button type="button" className="cs_icon_btn size-9" aria-label="Delete" title="Delete">
              <Trash2 className="size-4" />
            </button>
          }
          title="Delete this request?"
          description={`The request for ${request.recipientName} will be removed for good.`}
          confirmLabel="Yes, delete it"
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};
