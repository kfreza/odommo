import type { DonationStatus } from "@/constants";
import { apiClient, publicApiClient, type ApiResponse } from "@/lib/api-client";
import type { DonationRequestFormValues } from "./donation-requests.schema";
import type { DonationRequest, PublicDonationRequest } from "./donation-requests.types";

const BASE_PATH = "/donation-requests";

// "my": the logged-in user's own requests. "donations": requests they offered to donate to.
// "all": everyone's, for admins and volunteers only.
export type RequestScope = "my" | "donations" | "all";

const LIST_PATHS: Record<RequestScope, string> = {
  my: `${BASE_PATH}/my`,
  donations: `${BASE_PATH}/my-donations`,
  all: BASE_PATH,
};

export type DonationRequestListParams = { status?: DonationStatus; page?: number; limit?: number };

// Returns the whole response, because lists also need `meta` for the page numbers
export const getDonationRequests = async (scope: RequestScope, params: DonationRequestListParams) => {
  const response = await apiClient.get<ApiResponse<DonationRequest[]>>(LIST_PATHS[scope], { params });
  return response.data;
};

export const getPendingRequests = async (params: { page?: number; limit?: number }) => {
  const response = await publicApiClient.get<ApiResponse<PublicDonationRequest[]>>(`${BASE_PATH}/pending`, { params });
  return response.data;
};

export const getDonationRequest = async (id: string) => {
  const response = await apiClient.get<ApiResponse<DonationRequest>>(`${BASE_PATH}/${id}`);
  return response.data.data;
};

export const createDonationRequest = async (values: DonationRequestFormValues) => {
  const response = await apiClient.post<ApiResponse<DonationRequest>>(BASE_PATH, values);
  return response.data.data;
};

export const updateDonationRequest = async (id: string, values: DonationRequestFormValues) => {
  const response = await apiClient.patch<ApiResponse<DonationRequest>>(`${BASE_PATH}/${id}`, values);
  return response.data.data;
};

export const updateDonationStatus = async (id: string, status: "done" | "canceled") => {
  const response = await apiClient.patch<ApiResponse<DonationRequest>>(`${BASE_PATH}/${id}/status`, { status });
  return response.data.data;
};

export const deleteDonationRequest = async (id: string) => {
  await apiClient.delete(`${BASE_PATH}/${id}`);
};

export const donateToRequest = async (id: string) => {
  const response = await apiClient.patch<ApiResponse<DonationRequest>>(`${BASE_PATH}/${id}/donate`);
  return response.data.data;
};
