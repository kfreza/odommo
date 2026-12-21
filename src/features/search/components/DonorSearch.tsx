"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Droplets, SearchX, UsersRound } from "lucide-react";
import { parseSearchParams, toSearchQuery, type DonorSearchValues } from "../search.schema";
import { DonorSearchForm } from "./DonorSearchForm";

// The search lives in the URL, so a reload or a shared link keeps it
export const DonorSearch = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = parseSearchParams(searchParams);
  const searchKey = search ? toSearchQuery(search) : "empty";

  const handleSearch = (values: DonorSearchValues) => {
    router.push(`${pathname}?${toSearchQuery(values)}`, { scroll: false });
  };

  return (
    <>
      {/* key re-creates the form when the URL changes (back/forward) */}
      <DonorSearchForm key={searchKey} initialValues={search} onSearch={handleSearch} />

      <div className="mt-10" aria-live="polite">
        {search ? (
          // TODO(Phase 9): load matching donors from the API and show them as cards
          <div className="cs_card items-center py-14 text-center">
            <span className="cs_feature_icon">
              <UsersRound className="size-6" />
            </span>
            <h2 className="cs_card_title mt-5">
              {search.bloodGroup} donors in {search.upazila ? `${search.upazila}, ` : ""}
              {search.district}
            </h2>
            <p className="mt-2 max-w-md text-sm">
              Donor results are being connected and will appear here soon. Your search is saved in the link, so you
              can reload or share this page.
            </p>
          </div>
        ) : (
          <div className="cs_card items-center border-dashed py-14 text-center">
            <span className="cs_feature_icon">
              <Droplets className="size-6" />
            </span>
            <h2 className="cs_card_title mt-5">Find donors near you</h2>
            <p className="mt-2 max-w-md text-sm">
              Choose a blood group and a district, then press Search. Leave the upazila as &quot;Any upazila&quot; to
              search the whole district.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

// Shown in the initial HTML until the URL is read in the browser
export const DonorSearchFallback = () => (
  <div className="cs_card items-center py-14 text-center">
    <SearchX className="size-6 text-(--cs_body_color)" />
    <p className="mt-3 text-sm">Loading search…</p>
  </div>
);
