import { RecentRequests } from "@/features/donation-requests/components/RecentRequests";
import { requireSession } from "@/lib/session";

// Donor home for now; admins and volunteers get stats and charts in Phase 6
const DashboardHomePage = async () => {
  const user = await requireSession();

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">Welcome, {user.name}!</h1>
      <p className="mt-1 mb-8 text-sm">Thank you for being part of Odommo. Here is what is happening with you.</p>
      <RecentRequests />
    </>
  );
};

export default DashboardHomePage;
