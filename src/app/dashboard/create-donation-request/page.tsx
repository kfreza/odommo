import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { Notice } from "@/components/shared/Notice";
import { CreateRequest } from "@/features/donation-requests/components/CreateRequest";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Create donation request",
};

const CreateDonationRequestPage = async () => {
  const user = await requireSession();

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">Create donation request</h1>
      <p className="mt-1 mb-8 text-sm">Tell donors who needs blood, where and when.</p>
      {user.status === "blocked" ? (
        <Notice
          icon={ShieldAlert}
          title="Your account is blocked"
          message="Blocked accounts cannot create donation requests. Please contact an admin."
        />
      ) : (
        <CreateRequest requester={{ name: user.name, email: user.email }} />
      )}
    </>
  );
};

export default CreateDonationRequestPage;
