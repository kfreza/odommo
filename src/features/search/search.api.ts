import { apiClient, publicApiClient, type ApiResponse } from "@/lib/api-client";
import type { DonorSearchValues } from "./search.schema";
import type { Donor } from "./search.types";

type DonorPage = { page: number; limit: number };

export const searchDonors = async (search: DonorSearchValues, { page, limit }: DonorPage, isLoggedIn: boolean) => {
  const client = isLoggedIn ? apiClient : publicApiClient;
  const params = { ...search, eligible: search.eligible || undefined, page, limit };
  const response = await client.get<ApiResponse<Donor[]>>("/search", { params });
  return response.data;
};

const PDF_PAGE_SIZE = 50; // the most the API sends at once
export const PDF_MAX_DONORS = 500;

// Every result of the search, not just the page on screen
export const getAllDonors = async (search: DonorSearchValues, isLoggedIn: boolean) => {
  const donors: Donor[] = [];
  let totalPages = 1;
  for (let page = 1; page <= totalPages && donors.length < PDF_MAX_DONORS; page += 1) {
    const { data, meta } = await searchDonors(search, { page, limit: PDF_PAGE_SIZE }, isLoggedIn);
    donors.push(...data);
    totalPages = meta?.totalPages ?? 1;
  }
  return donors;
};
