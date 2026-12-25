"use client";

import Link from "next/link";
import { LayoutDashboard, LogOut } from "lucide-react";
import { UserAvatar } from "@/components/shared/UserAvatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLogout } from "@/features/auth/hooks/useLogout";

type UserMenuProps = {
  user: { name: string; email: string; image?: string | null };
};

// Avatar button in the navbar with Dashboard and Logout
export const UserMenu = ({ user }: UserMenuProps) => {
  const { logout, isLoggingOut } = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex cursor-pointer rounded-full ring-2 ring-(--cs_border_color) transition hover:ring-(--cs_primary_color) focus-visible:ring-(--cs_primary_color) focus-visible:outline-none"
          aria-label="Open user menu"
        >
          <UserAvatar name={user.name} image={user.image} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-60 rounded-xl p-2">
        <DropdownMenuLabel className="px-3 py-2">
          <p className="truncate text-sm font-semibold text-(--cs_heading_color)">{user.name}</p>
          <p className="truncate text-xs font-normal">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="cursor-pointer gap-2 px-3 py-2">
          <Link href="/dashboard">
            <LayoutDashboard /> Dashboard
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          className="cursor-pointer gap-2 px-3 py-2"
          disabled={isLoggingOut}
          onSelect={logout}
        >
          <LogOut /> Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
