"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { FundingList } from "./FundingList";
import { GiveFundDialog } from "./GiveFundDialog";
import { PaymentReturn } from "./PaymentReturn";

export const FundingView = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const isCanceled = searchParams.has("canceled");

  useEffect(() => {
    if (!isCanceled) return;
    toast.info("The payment was canceled. You have not been charged.", { id: "funding-canceled" });
    router.replace("/funding", { scroll: false });
  }, [isCanceled, router]);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="cs_section_title">Funding</h1>
          <p className="mt-2 max-w-xl">
            These people keep Odommo running, so that anyone who needs blood can find a donor.
          </p>
        </div>
        <GiveFundDialog />
      </div>
      {sessionId && <PaymentReturn sessionId={sessionId} />}
      <FundingList />
    </>
  );
};
