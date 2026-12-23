import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 ? page : 1;
};

// The filter and page of a list live in the URL (?status=pending&page=2), so a reload or the back button keeps them.
// `statuses` are the allowed filter values; anything else in the URL is ignored.
export const useListParams = <T extends string>(statuses: readonly T[]) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const status = statuses.find((item) => item === searchParams.get("status"));
  const page = parsePage(searchParams.get("page"));

  const getHref = (next: { status?: T; page?: number }) => {
    const params = new URLSearchParams();
    if (next.status) params.set("status", next.status);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  return { status, page, getHref };
};

// Goes to the last page when the current one no longer exists: after deleting the only row on it,
// or with a made-up page number in the URL
export const useLastPageRedirect = (isPastLastPage: boolean, lastPageHref: string) => {
  const router = useRouter();
  useEffect(() => {
    if (isPastLastPage) router.replace(lastPageHref);
  }, [isPastLastPage, lastPageHref, router]);
};
