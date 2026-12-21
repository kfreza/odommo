import type { Metadata } from "next";
import { DashboardPreview } from "@/features/dashboard/components/DashboardPreview";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | Odommo dashboard",
  },
};

// Sidebar layout for every dashboard page (no site navbar or footer here)
const DashboardLayout = ({ children }: LayoutProps<"/dashboard">) => {
  return <DashboardPreview>{children}</DashboardPreview>;
};

export default DashboardLayout;
