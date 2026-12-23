import { RecentRequests } from "@/features/donation-requests/components/RecentRequests";
import { StaffHome } from "@/features/stats/components/StaffHome";
import { requireSession } from "@/lib/session";

// Donors see their own recent requests; admins and volunteers see how the whole platform is doing
const DashboardHomePage = async () => {
  const user = await requireSession();
  const isStaff = user.role !== "donor";

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">Welcome, {user.name}!</h1>
      <p className="mt-1 mb-8 text-sm">
        {isStaff
          ? "Here is how Odommo is doing today."
          : "Thank you for being part of Odommo. Here is what is happening with you."}
      </p>
      {isStaff ? <StaffHome /> : <RecentRequests />}
    </>
  );
};

export default DashboardHomePage;
