import type { Metadata } from "next";
import { NoAccess } from "@/components/shared/NoAccess";
import { ApplicationList } from "@/features/volunteer/components/ApplicationList";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Volunteer requests",
};

const VolunteerRequestsPage = async () => {
  const user = await requireSession();
  if (user.role !== "admin") return <NoAccess />;

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">Volunteer requests</h1>
      <p className="mt-1 mb-8 text-sm">Donors who want to help. Approving one makes them a volunteer right away.</p>
      <ApplicationList />
    </>
  );
};

export default VolunteerRequestsPage;
