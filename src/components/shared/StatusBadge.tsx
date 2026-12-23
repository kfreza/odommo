import type { DonationStatus } from "@/constants";
import { cn } from "@/lib/utils";

export const STATUS_LABELS: Record<DonationStatus, string> = {
  pending: "Pending",
  inprogress: "In progress",
  done: "Done",
  canceled: "Canceled",
};

const STATUS_CLASSES: Record<DonationStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  inprogress: "bg-blue-100 text-blue-800",
  done: "bg-green-100 text-green-800",
  canceled: "bg-slate-200 text-slate-700",
};

export const StatusBadge = ({ status }: { status: DonationStatus }) => {
  return (
    <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap", STATUS_CLASSES[status])}>
      {STATUS_LABELS[status]}
    </span>
  );
};
