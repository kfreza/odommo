"use client";

import { useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { DashboardSidebar, type DashboardUser } from "./DashboardSidebar";

type DashboardShellProps = {
  user: DashboardUser;
  children: ReactNode;
};

// Full-width dashboard: fixed sidebar on large screens, a drawer on smaller ones (no top navbar)
export const DashboardShell = ({ user, children }: DashboardShellProps) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-full flex-1 bg-(--cs_body_bg)">
      <aside className="cs_dash_sidebar">
        <DashboardSidebar user={user} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-72">
        {/* Small screens only: opens the sidebar as a drawer */}
        <div className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-(--cs_border_color) bg-(--cs_card_color) px-4 lg:hidden">
          <Logo />
          <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <SheetTrigger asChild>
              <button type="button" className="cs_icon_btn" aria-label="Open dashboard menu">
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0" showCloseButton={false}>
              <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
              <DashboardSidebar user={user} onNavigate={() => setIsDrawerOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>

        <main className="flex flex-1 flex-col p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};
