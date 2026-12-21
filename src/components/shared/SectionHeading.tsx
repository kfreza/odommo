import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

// Same heading style for every section on the site
export const SectionHeading = ({ eyebrow, title, subtitle, align = "center", className }: SectionHeadingProps) => {
  const isCenter = align === "center";

  return (
    <div className={cn(isCenter && "mx-auto text-center", "max-w-2xl", className)}>
      {eyebrow && <span className="cs_section_eyebrow">{eyebrow}</span>}
      <h2 className="cs_section_title">{title}</h2>
      {subtitle && <p className={cn("cs_section_subtitle", isCenter && "mx-auto")}>{subtitle}</p>}
    </div>
  );
};
