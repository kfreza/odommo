import Link from "next/link";
import { cn } from "@/lib/utils";

type StatusFilterProps<T extends string> = {
  statuses: readonly T[];
  labels: Record<T, string>;
  selected?: T;
  getHref: (next: { status?: T }) => string;
};

// "All" plus one link per status. Choosing a filter goes back to page 1, because getHref gets no page.
export const StatusFilter = <T extends string>({ statuses, labels, selected, getHref }: StatusFilterProps<T>) => {
  const options = [{ label: "All", value: undefined }, ...statuses.map((value) => ({ label: labels[value], value }))];

  return (
    <nav aria-label="Filter by status" className="mb-6 flex flex-wrap gap-2">
      {options.map((option) => (
        <Link
          key={option.label}
          href={getHref({ status: option.value })}
          className={cn("cs_filter_link", option.value === selected && "cs_filter_link_active")}
          aria-current={option.value === selected ? "true" : undefined}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
};
