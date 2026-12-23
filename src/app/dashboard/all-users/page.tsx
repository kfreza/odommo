import type { Metadata } from "next";
import { AllUsers } from "@/features/users/components/AllUsers";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = {
  title: "All users",
};

const AllUsersPage = async () => {
  const user = await requireRole("admin");

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">All users</h1>
      <p className="mt-1 mb-8 text-sm">Block or unblock accounts and choose who helps run Odommo.</p>
      <AllUsers currentUserId={user.id} />
    </>
  );
};

export default AllUsersPage;
