import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PROFILE_KEY } from "@/features/profile/hooks/useProfile";
import {
  createDonationRequest,
  deleteDonationRequest,
  donateToRequest,
  getDonationRequest,
  getDonationRequests,
  getPendingRequests,
  updateDonationRequest,
  updateDonationStatus,
  type DonationRequestListParams,
  type RequestScope,
} from "../donation-requests.api";
import type { DonationRequestFormValues } from "../donation-requests.schema";

// Every key starts with "donation-requests", so one invalidate call refreshes all lists and details
const REQUESTS_KEY = ["donation-requests"];

export const useDonationRequests = (scope: RequestScope, params: DonationRequestListParams) =>
  useQuery({
    queryKey: [...REQUESTS_KEY, scope, params],
    queryFn: () => getDonationRequests(scope, params),
    placeholderData: keepPreviousData, // keeps the current page on screen while the next one loads
  });

export const usePendingRequests = (params: { page?: number; limit?: number }) =>
  useQuery({
    queryKey: [...REQUESTS_KEY, "pending", params],
    queryFn: () => getPendingRequests(params),
    placeholderData: keepPreviousData,
  });

export const useDonationRequest = (id: string) =>
  useQuery({ queryKey: [...REQUESTS_KEY, "detail", id], queryFn: () => getDonationRequest(id) });

export const useCreateDonationRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createDonationRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: REQUESTS_KEY }),
  });
};

export const useUpdateDonationRequest = (id: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: DonationRequestFormValues) => updateDonationRequest(id, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: REQUESTS_KEY }),
  });
};

// These three refresh the lists even after an error: it usually means someone else changed the request first
export const useUpdateDonationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: "done" | "canceled" }) => updateDonationStatus(id, status),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: REQUESTS_KEY });
      // "Done" also saves the donor's last donation date, and the donor can be this user
      queryClient.invalidateQueries({ queryKey: PROFILE_KEY });
    },
  });
};

export const useDeleteDonationRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteDonationRequest,
    onSettled: () => queryClient.invalidateQueries({ queryKey: REQUESTS_KEY }),
  });
};

export const useDonate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: donateToRequest,
    onSettled: () => queryClient.invalidateQueries({ queryKey: REQUESTS_KEY }),
  });
};
