"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, LogOut } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { ROLE_LABELS, getDashboardNav } from "@/config/dashboard-nav";
import type { Role } from "@/constants";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { cn } from "@/lib/utils";

export type DashboardUser = {
  name: string;
  email: string;
  image?: string | null;
  role: Role;
};

type DashboardSidebarProps = {
  user: DashboardUser;
  // Lets the mobile drawer close after a link is chosen
  onNavigate?: () => void;
};

// Sidebar content, shared by the desktop sidebar and the mobile drawer
export const DashboardSidebar = ({ user, onNavigate }: DashboardSidebarProps) => {
  const pathname = usePathname();
  const navItems = getDashboardNav(user.role);
  const { logout, isLoggingOut } = useLogout();

  // "/dashboard" must match exactly, other links also match their sub-pages
  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b border-(--cs_border_color) px-6 md:h-20">
        <Logo />
      </div>

      <nav aria-label="Dashboard" className="flex-1 overflow-y-auto px-3 py-5">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={cn("cs_dash_link", isActive(item.href) && "cs_dash_link_active")}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <item.icon className="size-5 shrink-0" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-1 border-t border-(--cs_border_color) p-4">
        <Link href="/" onClick={onNavigate} className="cs_dash_link">
          <ArrowLeft className="size-5 shrink-0" /> Back to website
        </Link>
        <button type="button" onClick={logout} disabled={isLoggingOut} className="cs_dash_link w-full cursor-pointer">
          <LogOut className="size-5 shrink-0" /> Logout
        </button>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-(--cs_muted_bg) p-3">
          <UserAvatar name={user.name} image={user.image} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-(--cs_heading_color)">{user.name}</p>
            <p className="truncate text-xs">{user.email}</p>
          </div>
          <span className="cs_role_badge ml-auto">{ROLE_LABELS[user.role]}</span>
        </div>
      </div>
    </div>
  );
};
