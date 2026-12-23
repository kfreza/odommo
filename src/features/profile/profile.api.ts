import { apiClient, type ApiResponse } from "@/lib/api-client";
import type { Profile } from "./profile.types";

export const PROFILE_QUERY_KEY = ["profile"];

export type UpdateProfileInput = Pick<Profile, "name" | "bloodGroup" | "district" | "upazila"> & { image?: string };

export const getProfile = async () => {
  const response = await apiClient.get<ApiResponse<Profile>>("/users/me");
  return response.data.data;
};

export const updateProfile = async (input: UpdateProfileInput) => {
  const response = await apiClient.patch<ApiResponse<Profile>>("/users/me", input);
  return response.data.data;
};
