import type { DonationStatus } from "@/constants";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<DonationStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-amber-100 text-amber-800" },
  inprogress: { label: "In progress", className: "bg-blue-100 text-blue-800" },
  done: { label: "Done", className: "bg-green-100 text-green-800" },
  canceled: { label: "Canceled", className: "bg-slate-200 text-slate-700" },
};

export const StatusBadge = ({ status }: { status: DonationStatus }) => {
  const { label, className } = STATUS_STYLES[status];
  return (
    <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap", className)}>
      {label}
    </span>
  );
};
