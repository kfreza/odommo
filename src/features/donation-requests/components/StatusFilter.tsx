import Link from "next/link";
import { STATUS_LABELS } from "@/components/shared/StatusBadge";
import { DONATION_STATUSES, type DonationStatus } from "@/constants";
import { cn } from "@/lib/utils";

type StatusFilterProps = {
  status?: DonationStatus;
  getHref: (next: { status?: DonationStatus }) => string;
};

// Choosing a filter goes back to page 1, because getHref gets no page
export const StatusFilter = ({ status, getHref }: StatusFilterProps) => {
  const options = [
    { label: "All", value: undefined },
    ...DONATION_STATUSES.map((value) => ({ label: STATUS_LABELS[value], value })),
  ];

  return (
    <nav aria-label="Filter by status" className="mb-6 flex flex-wrap gap-2">
      {options.map((option) => (
        <Link
          key={option.label}
          href={getHref({ status: option.value })}
          className={cn("cs_filter_link", option.value === status && "cs_filter_link_active")}
          aria-current={option.value === status ? "true" : undefined}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
};
