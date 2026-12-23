import { Suspense } from "react";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CardGridSkeleton } from "@/components/shared/Skeletons";
import { PendingRequests } from "@/features/donation-requests/components/PendingRequests";

export const metadata: Metadata = {
  title: "Blood donation requests",
};

const DonationRequestsPage = () => {
  return (
    <section className="cs_section">
      <div className="cs_container">
        <SectionHeading
          eyebrow="Donation requests"
          title="People who need blood now"
          subtitle="Every request here is still waiting for a donor. Open one to see the details and offer to donate."
        />
        <div className="mt-12">
          {/* The page number is read from the URL, which needs a Suspense boundary */}
          <Suspense fallback={<CardGridSkeleton label="Loading requests" />}>
            <PendingRequests />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default DonationRequestsPage;
