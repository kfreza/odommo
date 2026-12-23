import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { PageLoader } from "@/components/shared/PageLoader";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | Odommo dashboard",
  },
};

const DashboardFrame = async ({ children }: { children: ReactNode }) => {
  const user = await requireSession();
  return <DashboardShell user={user}>{children}</DashboardShell>;
};

// Sidebar layout for every dashboard page (no site navbar or footer here).
// The loader shows until the session is known, so nobody is sent to login while it is still loading.
const DashboardLayout = ({ children }: LayoutProps<"/dashboard">) => {
  return (
    <Suspense fallback={<PageLoader />}>
      <DashboardFrame>{children}</DashboardFrame>
    </Suspense>
  );
};

export default DashboardLayout;
