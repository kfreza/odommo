import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string;
  className?: string;
  // "light" is for dark backgrounds such as the footer
  variant?: "dark" | "light";
};

// Blood drop with a pulse line + wordmark
export const Logo = ({ href = "/", className, variant = "dark" }: LogoProps) => {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2", className)} aria-label={`${siteConfig.name} home`}>
      <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden="true">
        <path
          d="M16 2.5c-.4 0-.8.2-1 .5C11.6 7.6 6 14.6 6 20a10 10 0 0 0 20 0c0-5.4-5.6-12.4-9-17-.2-.3-.6-.5-1-.5Z"
          fill="var(--cs_primary_color)"
        />
        <path
          d="M9.5 20.5h3.2l1.6-3.4 2.6 6.2 1.8-4h3.8"
          fill="none"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          "font-heading text-2xl font-bold tracking-tight",
          variant === "light" ? "text-white" : "text-(--cs_heading_color)",
        )}
      >
        Odo<span className={variant === "light" ? "text-red-400" : "text-(--cs_primary_color)"}>mmo</span>
      </span>
    </Link>
  );
};
