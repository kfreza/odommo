import type { Metadata } from "next";
import { HandHeart, ShieldAlert } from "lucide-react";
import { Notice } from "@/components/shared/Notice";
import { BecomeVolunteer } from "@/features/volunteer/components/BecomeVolunteer";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Become a volunteer",
};

const BecomeVolunteerPage = async () => {
  const user = await requireSession();

  if (user.role !== "donor") {
    return (
      <Notice
        icon={HandHeart}
        title="You already help run Odommo"
        message="Thank you! You can see and update every donation request from your dashboard."
      />
    );
  }

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">Become a volunteer</h1>
      <p className="mt-1 mb-8 text-sm">Volunteers follow every donation request and help it reach a good end.</p>
      {user.status === "blocked" ? (
        <Notice
          icon={ShieldAlert}
          title="Your account is blocked"
          message="Blocked accounts cannot apply to volunteer. Please contact an admin."
        />
      ) : (
        <BecomeVolunteer />
      )}
    </>
  );
};

export default BecomeVolunteerPage;
