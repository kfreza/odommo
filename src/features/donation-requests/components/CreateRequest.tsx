"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCreateDonationRequest } from "../hooks/useDonationRequests";
import { DonationRequestForm } from "./DonationRequestForm";

export const CreateRequest = ({ requester }: { requester: { name: string; email: string } }) => {
  const router = useRouter();
  const { mutateAsync: createRequest } = useCreateDonationRequest();

  return (
    <DonationRequestForm
      requester={requester}
      submitLabel="Request blood"
      submittingLabel="Sending…"
      onSave={async (values) => {
        await createRequest(values);
        toast.success("Your request is live. Donors can see it now.");
        router.push("/dashboard/my-donation-requests");
      }}
    />
  );
};
