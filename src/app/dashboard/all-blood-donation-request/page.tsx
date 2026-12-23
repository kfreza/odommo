import type { Metadata } from "next";
import { NoAccess } from "@/components/shared/NoAccess";
import { RequestList } from "@/features/donation-requests/components/RequestList";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "All blood donation requests",
};

const AllBloodDonationRequestPage = async () => {
  const user = await requireSession();
  if (user.role === "donor") return <NoAccess />;
  const isAdmin = user.role === "admin";

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">
        All blood donation requests
      </h1>
      <p className="mt-1 mb-8 text-sm">
        {isAdmin
          ? "Every request on Odommo. You can edit, delete and update any of them."
          : "Every request on Odommo. Mark a donation as done or canceled when you know the outcome."}
      </p>
      <RequestList scope="all" canManage={isAdmin} />
    </>
  );
};

export default AllBloodDonationRequestPage;
