import { apiClient, type ApiResponse } from "@/lib/api-client";
import type { Funding } from "./funding.types";

const BASE_PATH = "/fundings";

export const getFundings = async (params: { page: number; limit: number }) => {
  const response = await apiClient.get<ApiResponse<Funding[]>>(BASE_PATH, { params });
  return response.data;
};

// Returns the address of Stripe's payment page
export const createCheckout = async (amount: number) => {
  const response = await apiClient.post<ApiResponse<{ url: string }>>(`${BASE_PATH}/checkout`, { amount });
  return response.data.data.url;
};

// The server asks Stripe whether this payment is real. Calling it again saves nothing twice.
export const confirmFunding = async (sessionId: string) => {
  const response = await apiClient.post<ApiResponse<Funding>>(`${BASE_PATH}/confirm`, { sessionId });
  return response.data.data;
};
