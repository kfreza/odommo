import type { Metadata } from "next";
import { RequestList } from "@/features/donation-requests/components/RequestList";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "My donations",
};

const MyDonationsPage = async () => {
  await requireSession();

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">My donations</h1>
      <p className="mt-1 mb-8 text-sm">
        Requests you offered to donate to. The requester or our team marks them as done.
      </p>
      <RequestList scope="donations" />
    </>
  );
};

export default MyDonationsPage;
