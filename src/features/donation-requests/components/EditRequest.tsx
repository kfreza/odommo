"use client";

import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { FileSearch, Lock, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { PageLoader } from "@/components/shared/PageLoader";
import type { Role } from "@/constants";
import { useDonationRequest, useUpdateDonationRequest } from "../hooks/useDonationRequests";
import { DonationRequestForm } from "./DonationRequestForm";

type EditRequestProps = {
  id: string;
  user: { id: string; role: Role };
};

// The checks here only explain the situation; the server enforces the same rules
export const EditRequest = ({ id, user }: EditRequestProps) => {
  const router = useRouter();
  const { data: request, error, refetch } = useDonationRequest(id);
  const { mutateAsync: updateRequest } = useUpdateDonationRequest(id);

  if (!request) {
    if (!error) return <PageLoader label="Loading the request" />;
    const status = isAxiosError(error) ? error.response?.status : undefined;
    if (status === 404 || status === 400) {
      return (
        <Notice icon={FileSearch} title="Request not found" message="It may have been deleted, or the link is wrong." />
      );
    }
    return <ErrorView error={error} retry={refetch} />;
  }

  const isOwner = request.requesterId === user.id;
  if (!isOwner && user.role !== "admin") {
    return (
      <Notice
        icon={ShieldAlert}
        title="You cannot edit this request"
        message="Only the person who made the request or an admin can change it."
      />
    );
  }

  if (request.status === "done" || request.status === "canceled") {
    return (
      <Notice icon={Lock} title="This request is closed" message="A done or canceled request can no longer be edited." />
    );
  }

  return (
    <DonationRequestForm
      requester={{ name: request.requesterName, email: request.requesterEmail }}
      request={request}
      submitLabel="Save changes"
      submittingLabel="Saving…"
      onSave={async (values) => {
        await updateRequest(values);
        toast.success("The request has been updated.");
        router.push(isOwner ? "/dashboard/my-donation-requests" : "/dashboard/all-blood-donation-request");
      }}
    />
  );
};
