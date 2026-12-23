import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUsers, updateUserAccess, type UserAccessChange, type UserListParams } from "../users.api";

const USERS_KEY = ["users"];

export const useUsers = (params: UserListParams) =>
  useQuery({
    queryKey: [...USERS_KEY, params],
    queryFn: () => getUsers(params),
    placeholderData: keepPreviousData, // keeps the current page on screen while the next one loads
  });

export const useUpdateUserAccess = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, change }: { id: string; change: UserAccessChange }) => updateUserAccess(id, change),
    onSettled: () => queryClient.invalidateQueries({ queryKey: USERS_KEY }),
  });
};
