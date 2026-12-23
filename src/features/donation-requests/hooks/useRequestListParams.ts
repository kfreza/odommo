import { usePathname, useSearchParams } from "next/navigation";
import { DONATION_STATUSES, type DonationStatus } from "@/constants";

const parseStatus = (value: string | null): DonationStatus | undefined =>
  DONATION_STATUSES.find((status) => status === value);

const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 ? page : 1;
};

// The filter and page live in the URL (?status=pending&page=2), so a reload or the back button keeps them
export const useRequestListParams = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const status = parseStatus(searchParams.get("status"));
  const page = parsePage(searchParams.get("page"));

  const getHref = (next: { status?: DonationStatus; page?: number }) => {
    const params = new URLSearchParams();
    if (next.status) params.set("status", next.status);
    if (next.page && next.page > 1) params.set("page", String(next.page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  return { status, page, getHref };
};
