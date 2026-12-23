"use client";

import { useState } from "react";
import Link from "next/link";
import { FileDown, LoaderCircle, SearchX } from "lucide-react";
import { toast } from "sonner";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { Pagination } from "@/components/shared/Pagination";
import { CardGridSkeleton } from "@/components/shared/Skeletons";
import { useLastPageRedirect } from "@/hooks/useListParams";
import { getErrorMessage } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import { downloadDonorsPdf } from "../donors-pdf";
import { useDonorSearch } from "../hooks/useDonorSearch";
import { getAllDonors } from "../search.api";
import type { DonorSearchValues } from "../search.schema";
import { DonorCard } from "./DonorCard";

type DonorResultsProps = {
  search: DonorSearchValues;
  page: number;
  getHref: (page: number) => string;
};

export const DonorResults = ({ search, page, getHref }: DonorResultsProps) => {
  const { data, error, refetch, isPlaceholderData, isLoggedIn } = useDonorSearch(search, page);
  const [isDownloading, setIsDownloading] = useState(false);

  const total = data?.meta?.total ?? 0;
  const totalPages = data?.meta?.totalPages ?? 0;
  useLastPageRedirect(!isPlaceholderData && total > 0 && page > totalPages, getHref(totalPages));

  if (!data) {
    return error ? <ErrorView error={error} retry={refetch} /> : <CardGridSkeleton label="Looking for donors" />;
  }

  const area = search.upazila ? `${search.upazila}, ${search.district}` : search.district;

  if (total === 0) {
    return (
      <Notice
        icon={SearchX}
        title={
          search.eligible
            ? `No ${search.bloodGroup} donors in ${area} can donate now`
            : `No ${search.bloodGroup} donors in ${area} yet`
        }
        message={
          search.eligible
            ? 'Untick "Only donors who can donate now" to see everyone, or try a nearby district.'
            : search.upazila
            ? 'Try "Any upazila" to search the whole district, or a nearby district.'
            : "Try a nearby district, or create a donation request so donors can find you."
        }
      />
    );
  }

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadDonorsPdf(await getAllDonors(search, isLoggedIn), search);
    } catch (downloadError) {
      toast.error(getErrorMessage(downloadError, "The PDF could not be created. Please try again."));
    }
    setIsDownloading(false);
  };

  return (
    <div className={cn("transition-opacity", isPlaceholderData && "opacity-60")} aria-busy={isPlaceholderData}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold text-(--cs_heading_color)">
            {total} {search.bloodGroup} {total === 1 ? "donor" : "donors"} in {area}
            {search.eligible && " who can donate now"}
          </h2>
          {!isLoggedIn && (
            <p className="mt-1 text-sm">
              <Link
                href={`/login?redirect=${encodeURIComponent(getHref(page))}`}
                className="font-semibold text-(--cs_primary_color) hover:underline"
              >
                Log in
              </Link>{" "}
              to see how to contact them.
            </p>
          )}
        </div>
        <button type="button" onClick={handleDownload} disabled={isDownloading} className="cs_btn cs_btn_style_2">
          {isDownloading ? <LoaderCircle className="size-4 animate-spin" /> : <FileDown className="size-4" />}
          {isDownloading ? "Preparing…" : "Download PDF"}
        </button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.data.map((donor) => (
          <DonorCard key={donor.id} donor={donor} />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} getHref={getHref} />
    </div>
  );
};
