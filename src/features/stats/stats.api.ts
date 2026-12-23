import { apiClient, type ApiResponse } from "@/lib/api-client";
import type { Stats } from "./stats.types";

export const getStats = async () => {
  const response = await apiClient.get<ApiResponse<Stats>>("/stats");
  return response.data.data;
};
