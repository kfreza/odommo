import { Siren, TriangleAlert } from "lucide-react";
import type { UrgencyLevel } from "@/constants";
import { cn } from "@/lib/utils";

export const URGENCY_LABELS: Record<UrgencyLevel, string> = {
  normal: "Normal",
  urgent: "Urgent",
  critical: "Critical",
};

const BADGES = {
  urgent: { icon: TriangleAlert, className: "bg-orange-100 text-orange-800" },
  critical: { icon: Siren, className: "bg-red-700 text-white" },
};

// Normal requests get no badge, so the ones that need attention stand out
export const UrgencyBadge = ({ urgency }: { urgency: UrgencyLevel }) => {
  if (urgency === "normal") return null;
  const { icon: Icon, className } = BADGES[urgency];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        className,
      )}
    >
      <Icon className="size-3.5" /> {URGENCY_LABELS[urgency]}
    </span>
  );
};
