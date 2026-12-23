import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfile, updateProfile } from "../profile.api";

const PROFILE_KEY = ["profile"];

export const useProfile = () => useQuery({ queryKey: PROFILE_KEY, queryFn: getProfile });

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (profile) => queryClient.setQueryData(PROFILE_KEY, profile),
  });
};
