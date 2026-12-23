import type { Metadata } from "next";
import { EditRequest } from "@/features/donation-requests/components/EditRequest";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Edit donation request",
};

const EditDonationRequestPage = async ({ params }: PageProps<"/dashboard/edit-donation-request/[id]">) => {
  const user = await requireSession();
  const { id } = await params;

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">Edit donation request</h1>
      <p className="mt-1 mb-8 text-sm">Update the details donors see.</p>
      <EditRequest id={id} user={{ id: user.id, role: user.role }} />
    </>
  );
};

export default EditDonationRequestPage;
