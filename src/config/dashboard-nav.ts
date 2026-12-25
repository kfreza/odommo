import {
  ClipboardCheck,
  ClipboardList,
  ClipboardPlus,
  Droplets,
  HandHeart,
  HeartHandshake,
  LayoutDashboard,
  Search,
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

// Every dashboard link and who can see it. Dashboard routes follow the assignment, except the extra "My donations".
export const dashboardNavItems: DashboardNavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ALL_ROLES },
  { label: "My profile", href: "/dashboard/profile", icon: UserRound, roles: ALL_ROLES },
  { label: "My donation requests", href: "/dashboard/my-donation-requests", icon: ClipboardList, roles: ALL_ROLES },
  { label: "Create request", href: "/dashboard/create-donation-request", icon: ClipboardPlus, roles: ALL_ROLES },
  // Public page: donors have no other way from the dashboard to requests they can donate to
  { label: "Find requests", href: "/donation-requests", icon: Search, roles: ["donor"] },
  { label: "My donations", href: "/dashboard/my-donations", icon: HeartHandshake, roles: ALL_ROLES },
  { label: "Become a volunteer", href: "/dashboard/become-volunteer", icon: HandHeart, roles: ["donor"] },
  { label: "All users", href: "/dashboard/all-users", icon: Users, roles: ["admin"] },
  {
    label: "All blood requests",
    href: "/dashboard/all-blood-donation-request",
    icon: Droplets,
    roles: ["admin", "volunteer"],
  },
  { label: "Volunteer requests", href: "/dashboard/volunteer-requests", icon: ClipboardCheck, roles: ["admin"] },
];

export const getDashboardNav = (role: Role) => dashboardNavItems.filter((item) => item.roles.includes(role));

export const ROLE_LABELS: Record<Role, string> = {
  donor: "Donor",
  volunteer: "Volunteer",
  admin: "Admin",
};
