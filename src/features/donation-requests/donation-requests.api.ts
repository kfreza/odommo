import type { DonationStatus } from "@/constants";
import { apiClient, type ApiResponse } from "@/lib/api-client";
import type { DonationRequestFormValues } from "./donation-requests.schema";
import type { DonationRequest } from "./donation-requests.types";

const BASE_PATH = "/donation-requests";

export type DonationRequestListParams = { status?: DonationStatus; page?: number; limit?: number };

// Returns the whole response, because lists also need `meta` for the page numbers
export const getMyDonationRequests = async (params: DonationRequestListParams) => {
  const response = await apiClient.get<ApiResponse<DonationRequest[]>>(`${BASE_PATH}/my`, { params });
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
