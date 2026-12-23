"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Droplets } from "lucide-react";
import { Notice } from "@/components/shared/Notice";
import { parsePage } from "@/hooks/useListParams";
import { parseSearchParams, toSearchQuery, type DonorSearchValues } from "../search.schema";
import { DonorResults } from "./DonorResults";
import { DonorSearchForm } from "./DonorSearchForm";

// The search lives in the URL, so a reload or a shared link keeps it
export const DonorSearch = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = parseSearchParams(searchParams);
  const page = parsePage(searchParams.get("page"));

  const handleSearch = (values: DonorSearchValues) => {
    router.push(`${pathname}?${toSearchQuery(values)}`, { scroll: false });
  };

  return (
    <>
      {/* key re-creates the form when the search in the URL changes (back/forward) */}
      <DonorSearchForm
        key={search ? toSearchQuery(search) : "empty"}
        initialValues={search}
        onSearch={handleSearch}
      />

      <div className="mt-10" aria-live="polite">
        {search ? (
          <DonorResults
            search={search}
            page={page}
            getHref={(next) => `${pathname}?${toSearchQuery(search)}${next > 1 ? `&page=${next}` : ""}`}
          />
        ) : (
          <Notice
            icon={Droplets}
            title="Find donors near you"
            message={
              'Choose a blood group and a district, then press Search. Leave the upazila as "Any upazila" to search the whole district.'
            }
          />
        )}
      </div>
    </>
  );
};
