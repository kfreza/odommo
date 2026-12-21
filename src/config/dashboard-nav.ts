import {
  ClipboardList,
  ClipboardPlus,
  Droplets,
  LayoutDashboard,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/constants";

export type DashboardNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: Role[];
};

const ALL_ROLES: Role[] = ["donor", "volunteer", "admin"];

// Every dashboard link and who can see it. Routes follow the assignment.
export const dashboardNavItems: DashboardNavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ALL_ROLES },
  { label: "My profile", href: "/dashboard/profile", icon: UserRound, roles: ALL_ROLES },
  { label: "My donation requests", href: "/dashboard/my-donation-requests", icon: ClipboardList, roles: ALL_ROLES },
  { label: "Create request", href: "/dashboard/create-donation-request", icon: ClipboardPlus, roles: ALL_ROLES },
  { label: "All users", href: "/dashboard/all-users", icon: Users, roles: ["admin"] },
  {
    label: "All blood requests",
    href: "/dashboard/all-blood-donation-request",
    icon: Droplets,
    roles: ["admin", "volunteer"],
  },
];

export const getDashboardNav = (role: Role) => dashboardNavItems.filter((item) => item.roles.includes(role));

export const ROLE_LABELS: Record<Role, string> = {
  donor: "Donor",
  volunteer: "Volunteer",
  admin: "Admin",
};
