import { LayoutDashboard } from "lucide-react";
import { requireSession } from "@/lib/session";

// Placeholder home; the role-based widgets are built in Phases 5 and 6
const DashboardHomePage = async () => {
  const user = await requireSession();

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">Welcome, {user.name}!</h1>
      <p className="mt-1 text-sm">Your requests, profile and statistics will live here.</p>

      <div className="cs_card mt-8 h-auto items-center border-dashed py-16 text-center">
        <span className="cs_feature_icon">
          <LayoutDashboard className="size-6" />
        </span>
        <h2 className="cs_card_title mt-5">Your dashboard is being built</h2>
        <p className="mt-2 max-w-md text-sm">
          Your recent donation requests will appear here, along with live statistics for admins and volunteers.
        </p>
      </div>
    </>
  );
};

export default DashboardHomePage;
