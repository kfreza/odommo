import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  icon: LucideIcon;
  value: string;
  title: string;
};

export const StatCard = ({ icon: Icon, value, title }: StatCardProps) => {
  return (
    <div className="cs_card flex-row items-center gap-4">
      <span className="cs_feature_icon shrink-0">
        <Icon className="size-6" />
      </span>
      <div className="min-w-0">
        <p className="font-heading text-2xl font-bold break-words text-(--cs_heading_color) md:text-3xl">{value}</p>
        <p className="text-sm">{title}</p>
      </div>
    </div>
  );
};
