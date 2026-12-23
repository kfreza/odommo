import { apiClient, type ApiResponse } from "@/lib/api-client";
import type { VolunteerFormValues } from "./volunteer.schema";
import type { VolunteerApplication, VolunteerStatus } from "./volunteer.types";

const BASE_PATH = "/volunteer-requests";

export type ApplicationListParams = { status?: VolunteerStatus; page?: number; limit?: number };
export type ReviewStatus = Exclude<VolunteerStatus, "pending">;

export const getMyApplication = async () => {
  const response = await apiClient.get<ApiResponse<VolunteerApplication | null>>(`${BASE_PATH}/my`);
  return response.data.data;
};

export const applyToVolunteer = async (values: VolunteerFormValues) => {
  const response = await apiClient.post<ApiResponse<VolunteerApplication>>(BASE_PATH, values);
  return response.data.data;
};

export const getApplications = async (params: ApplicationListParams) => {
  const response = await apiClient.get<ApiResponse<VolunteerApplication[]>>(BASE_PATH, { params });
  return response.data;
};

export const reviewApplication = async (id: string, status: ReviewStatus) => {
  const response = await apiClient.patch<ApiResponse<VolunteerApplication>>(`${BASE_PATH}/${id}`, { status });
  return response.data.data;
};
