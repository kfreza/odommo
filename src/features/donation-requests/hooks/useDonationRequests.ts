import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createDonationRequest, getDonationRequest, updateDonationRequest } from "../donation-requests.api";
import type { DonationRequestFormValues } from "../donation-requests.schema";

// Every key starts with "donation-requests", so one invalidate call refreshes all lists and details
const REQUESTS_KEY = ["donation-requests"];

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
