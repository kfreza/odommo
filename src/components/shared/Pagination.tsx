import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  totalPages: number;
  getHref: (page: number) => string;
};

// First, last and the pages around the current one; null marks a gap. 6 of 10 → 1 … 5 6 7 … 10
const getPageItems = (page: number, totalPages: number) => {
  const pages = [1, page - 1, page, page + 1, totalPages].filter((item) => item >= 1 && item <= totalPages);
  const unique = [...new Set(pages)].sort((a, b) => a - b);
  return unique.flatMap((item, index) => (index > 0 && item - unique[index - 1] > 1 ? [null, item] : [item]));
};

// Page numbers are links, so they work with the back button and can be shared
export const Pagination = ({ page, totalPages, getHref }: PaginationProps) => {
  if (totalPages <= 1) return null;

  const renderArrow = (target: number, label: string, Icon: typeof ChevronLeft) =>
    target >= 1 && target <= totalPages ? (
      <Link href={getHref(target)} className="cs_page_link" aria-label={label}>
        <Icon className="size-4" />
      </Link>
    ) : (
      <span className="cs_page_link cs_page_link_disabled" aria-hidden="true">
        <Icon className="size-4" />
      </span>
    );

  return (
    <nav aria-label="Pages" className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
      {renderArrow(page - 1, "Previous page", ChevronLeft)}
      {getPageItems(page, totalPages).map((item, index) =>
        item === null ? (
          <span key={`gap-${index}`} className="px-1" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={getHref(item)}
            className={cn("cs_page_link", item === page && "cs_page_link_active")}
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
          >
            {item}
          </Link>
        ),
      )}
      {renderArrow(page + 1, "Next page", ChevronRight)}
    </nav>
  );
};
