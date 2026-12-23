import type { Metadata } from "next";
import { RequestList } from "@/features/donation-requests/components/RequestList";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "My donation requests",
};

const MyDonationRequestsPage = async () => {
  await requireSession();

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">My donation requests</h1>
      <p className="mt-1 mb-8 text-sm">Every request you have made, newest first.</p>
      <RequestList scope="my" canManage />
    </>
  );
};

export default MyDonationRequestsPage;
