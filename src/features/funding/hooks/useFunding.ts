import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { confirmFunding, createCheckout, getFundings } from "../funding.api";

export const FUNDINGS_KEY = ["fundings"];

export const useFundings = (params: { page: number; limit: number }) =>
  useQuery({
    queryKey: [...FUNDINGS_KEY, params],
    queryFn: () => getFundings(params),
    placeholderData: keepPreviousData,
  });

export const useCreateCheckout = () => useMutation({ mutationFn: createCheckout });

// A query, not a mutation: it runs once when the page opens and is safe to repeat after a network error
export const useConfirmFunding = (sessionId: string) =>
  useQuery({
    queryKey: ["funding-confirmation", sessionId],
    queryFn: () => confirmFunding(sessionId),
    staleTime: Infinity,
  });
