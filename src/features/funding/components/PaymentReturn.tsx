"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { LoaderCircle, RotateCcw, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/api-client";
import { formatTaka } from "@/lib/format";
import { FUNDINGS_KEY, useConfirmFunding } from "../hooks/useFunding";

// Shown when Stripe sends the user back with ?session_id=. The id stays in the URL until the payment is saved,
// so after a network problem a reload or "Try again" can still finish it.
export const PaymentReturn = ({ sessionId }: { sessionId: string }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: funding, error, refetch, isFetching } = useConfirmFunding(sessionId);

  useEffect(() => {
    if (!funding) return;
    // The id keeps React's double effects in development from showing two messages
    toast.success(`Thank you! We received your ${formatTaka(funding.amount)}.`, { id: funding.id });
    queryClient.invalidateQueries({ queryKey: FUNDINGS_KEY });
    queryClient.invalidateQueries({ queryKey: ["stats"] });
    router.replace("/funding", { scroll: false });
  }, [funding, queryClient, router]);

  if (error && !isFetching) {
    return (
      <div role="alert" className="cs_card mb-8 h-auto items-center gap-4 p-5 text-sm sm:flex-row sm:justify-between">
        <p className="flex items-start gap-2">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-(--cs_primary_color)" />
          We could not confirm your payment: {getErrorMessage(error)}
        </p>
        <button type="button" onClick={() => refetch()} className="cs_btn cs_btn_style_2 shrink-0 px-4 py-2">
          <RotateCcw className="size-4" /> Try again
        </button>
      </div>
    );
  }

  return (
    <p role="status" className="cs_card mb-8 h-auto flex-row items-center gap-3 p-5 text-sm">
      <LoaderCircle className="size-4 animate-spin text-(--cs_primary_color)" /> Confirming your payment with Stripe…
    </p>
  );
};
