import type { Metadata } from "next";
import { FundingView } from "@/features/funding/components/FundingView";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Funding",
};

const FundingPage = async () => {
  await requireSession();

  return (
    <section className="cs_section py-10 md:py-16">
      <div className="cs_container">
        <FundingView />
      </div>
    </section>
  );
};

export default FundingPage;
