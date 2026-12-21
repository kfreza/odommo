"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogIn, Menu } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { publicNavLinks } from "@/config/nav";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="cs_site_header">
      <nav className="cs_container flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Main">
        <Logo />

        {/* Desktop */}
        <div className="hidden items-center gap-2 md:flex">
          <ul className="flex items-center gap-1">
            {publicNavLinks.map((link) => (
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
          <Link href="/login" className="cs_btn cs_btn_style_1 ml-2 px-5 py-2.5">
            <LogIn className="size-4" /> Login
          </Link>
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
              {publicNavLinks.map((link) => (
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
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};
