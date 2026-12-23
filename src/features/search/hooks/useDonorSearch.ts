import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSession } from "@/lib/auth-client";
import { searchDonors } from "../search.api";
import type { DonorSearchValues } from "../search.schema";

const PAGE_SIZE = 9;

export const useDonorSearch = (search: DonorSearchValues, page: number) => {
  const { data: session, isPending } = useSession();
  const isLoggedIn = Boolean(session);

  const query = useQuery({
    queryKey: ["donors", search, page, isLoggedIn],
    queryFn: () => searchDonors(search, { page, limit: PAGE_SIZE }, isLoggedIn),
    // Wait until we know whether there is a login, because only then are emails included
    enabled: !isPending,
    placeholderData: keepPreviousData,
  });

  return { ...query, isLoggedIn };
};
