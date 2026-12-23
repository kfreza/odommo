import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  applyToVolunteer,
  getApplications,
  getMyApplication,
  reviewApplication,
  type ApplicationListParams,
  type ReviewStatus,
} from "../volunteer.api";

const VOLUNTEER_KEY = ["volunteer-requests"];

export const useMyApplication = () => useQuery({ queryKey: [...VOLUNTEER_KEY, "my"], queryFn: getMyApplication });

export const useApply = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: applyToVolunteer,
    onSettled: () => queryClient.invalidateQueries({ queryKey: VOLUNTEER_KEY }),
  });
};

export const useApplications = (params: ApplicationListParams) =>
  useQuery({
    queryKey: [...VOLUNTEER_KEY, "all", params],
    queryFn: () => getApplications(params),
    placeholderData: keepPreviousData,
  });

export const useReviewApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReviewStatus }) => reviewApplication(id, status),
    // An approval also changes the user's role, which the user list and the donor count show
    onSettled: () =>
      Promise.all([VOLUNTEER_KEY, ["users"], ["stats"]].map((queryKey) => queryClient.invalidateQueries({ queryKey }))),
  });
};
