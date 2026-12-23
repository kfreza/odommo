import type { Metadata } from "next";
import { RequestDetails } from "@/features/donation-requests/components/RequestDetails";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Donation request details",
};

const DonationRequestDetailsPage = async ({ params }: PageProps<"/donation-requests/[id]">) => {
  const user = await requireSession();
  const { id } = await params;

  return (
    <section className="cs_section py-10 md:py-16">
      <div className="cs_container">
        <RequestDetails id={id} user={{ id: user.id, name: user.name, email: user.email }} />
      </div>
    </section>
  );
};

export default DonationRequestDetailsPage;
