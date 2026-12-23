"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LogIn, LogOut, Menu } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { privateNavLinks, publicNavLinks } from "@/config/nav";
import { useLogout } from "@/features/auth/hooks/use-logout";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { UserMenu } from "./UserMenu";

export const Navbar = () => {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const { logout, isLoggingOut } = useLogout();

  const user = session?.user;
  const navLinks = user ? [...publicNavLinks, ...privateNavLinks] : publicNavLinks;

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="cs_site_header">
      <nav className="cs_container flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Main">
        <Logo />

        {/* Desktop */}
        <div className="hidden items-center gap-2 md:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn("cs_nav_link", isActive(link.href) && "cs_nav_link_active")}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="ml-2 flex min-w-10 justify-end">
            {isPending ? (
              // Placeholder until the session is known, so Login does not flash for logged-in users
              <span className="size-10 animate-pulse rounded-full bg-(--cs_muted_bg)" aria-hidden="true" />
            ) : user ? (
              <UserMenu user={user} />
            ) : (
              <Link href="/login" className="cs_btn cs_btn_style_1 px-5 py-2.5">
                <LogIn className="size-4" /> Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile */}
        <Sheet>
          <SheetTrigger asChild>
            <button type="button" className="cs_icon_btn md:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 p-0">
            <SheetHeader className="border-b border-(--cs_border_color) p-5">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetClose asChild>
                <Logo />
              </SheetClose>
            </SheetHeader>
            <ul className="flex flex-col gap-1 px-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <SheetClose asChild>
                    <Link
                      href={link.href}
                      className={cn("cs_nav_link block", isActive(link.href) && "cs_nav_link_active")}
                      aria-current={isActive(link.href) ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-2 border-t border-(--cs_border_color) p-5">
              {isPending ? (
                <span className="h-11 animate-pulse rounded-xl bg-(--cs_muted_bg)" aria-hidden="true" />
              ) : user ? (
                <>
                  <div className="mb-2 flex items-center gap-3">
                    <UserAvatar name={user.name} image={user.image} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-(--cs_heading_color)">{user.name}</p>
                      <p className="truncate text-xs">{user.email}</p>
                    </div>
                  </div>
                  <SheetClose asChild>
                    <Link href="/dashboard" className="cs_btn cs_btn_style_1 w-full">
                      <LayoutDashboard className="size-4" /> Dashboard
                    </Link>
                  </SheetClose>
                  <button
                    type="button"
                    onClick={logout}
                    disabled={isLoggingOut}
                    className="cs_btn cs_btn_style_2 w-full"
                  >
                    <LogOut className="size-4" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <SheetClose asChild>
                    <Link href="/login" className="cs_btn cs_btn_style_1 w-full">
                      <LogIn className="size-4" /> Login
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link href="/register" className="cs_btn cs_btn_style_2 w-full">
                      Join as a donor
                    </Link>
                  </SheetClose>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};
