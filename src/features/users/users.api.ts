import type { Role, UserStatus } from "@/constants";
import { apiClient, type ApiResponse } from "@/lib/api-client";
import type { User } from "./users.types";

export type UserListParams = { status?: UserStatus; page?: number; limit?: number };

export type UserAccessChange = { status: UserStatus } | { role: Role };

export const getUsers = async (params: UserListParams) => {
  const response = await apiClient.get<ApiResponse<User[]>>("/users", { params });
  return response.data;
};

export const updateUserAccess = async (id: string, change: UserAccessChange) => {
  const path = "status" in change ? "status" : "role";
  const response = await apiClient.patch<ApiResponse<User>>(`/users/${id}/${path}`, change);
  return response.data;
};
