import { Suspense } from "react";
import type { Metadata } from "next";
import { PageLoader } from "@/components/shared/PageLoader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DonorSearch } from "@/features/search/components/DonorSearch";

export const metadata: Metadata = {
  title: "Search donors",
};

const SearchPage = () => {
  return (
    <section className="cs_section">
      <div className="cs_container">
        <SectionHeading
          eyebrow="Search donors"
          title="Find a blood donor near you"
          subtitle="Search by blood group and location to find donors who can reach the hospital quickly."
        />
        <div className="mt-12">
          {/* useSearchParams must sit inside a Suspense boundary */}
          <Suspense fallback={<PageLoader label="Loading search" />}>
            <DonorSearch />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default SearchPage;
