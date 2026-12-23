"use client";

import { useState } from "react";
import { HeartHandshake, LoaderCircle, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProfile } from "@/features/profile/hooks/useProfile";
import { getErrorMessage } from "@/lib/api-client";
import { formatDate, formatTime } from "@/lib/date";
import { fieldClass } from "@/lib/form";
import type { DonationRequest } from "../donation-requests.types";
import { useDonate } from "../hooks/useDonationRequests";

type DonateDialogProps = {
  request: DonationRequest;
  // The logged-in user, who becomes the donor. Shown only: the server takes the donor from the login.
  donor: { name: string; email: string };
};

export const DonateDialog = ({ request, donor }: DonateDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutateAsync: donate, isPending } = useDonate();
  const { data: profile } = useProfile();

  // Only a warning: the blood bank decides, and the saved date may be out of date
  const nextDonationDate = profile?.nextDonationDate;
  const isTooSoon = Boolean(nextDonationDate && nextDonationDate > request.donationDate);

  const handleConfirm = async () => {
    try {
      await donate(request.id);
      toast.success("Thank you! You are now the donor for this request.");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !isPending && setIsOpen(open)}>
      <DialogTrigger asChild>
        <button type="button" className="cs_btn cs_btn_style_1 w-full sm:w-auto">
          <HeartHandshake className="size-4" /> Donate
        </button>
      </DialogTrigger>
      <DialogContent className="gap-5 rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-(--cs_heading_color)">Confirm your donation</DialogTitle>
          <DialogDescription>
            You are offering to give {request.bloodGroup} blood to {request.recipientName} on{" "}
            {formatDate(request.donationDate)} at {formatTime(request.donationTime)}. The requester will see your name
            and email.
          </DialogDescription>
        </DialogHeader>
        {isTooSoon && profile?.lastDonationDate && nextDonationDate && (
          <p role="alert" className="flex gap-2.5 rounded-xl bg-amber-50 p-3.5 text-sm text-amber-900">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            <span>
              You last gave blood on {formatDate(profile.lastDonationDate)}. It is safer to wait until{" "}
              {formatDate(nextDonationDate)}. Please ask the blood bank before you confirm.
            </span>
          </p>
        )}
        <div>
          <Label htmlFor="donor-name" className="cs_form_label">
            Donor name
          </Label>
          <Input id="donor-name" className={fieldClass} value={donor.name} disabled readOnly />
        </div>
        <div>
          <Label htmlFor="donor-email" className="cs_form_label">
            Donor email
          </Label>
          <Input id="donor-email" className={fieldClass} value={donor.email} disabled readOnly />
        </div>
        <button type="button" onClick={handleConfirm} disabled={isPending} className="cs_btn cs_btn_style_1 w-full">
          {isPending && <LoaderCircle className="size-4 animate-spin" />}
          {isPending ? "Confirming…" : "Confirm"}
        </button>
      </DialogContent>
    </Dialog>
  );
};
