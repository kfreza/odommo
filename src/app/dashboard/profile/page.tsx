import type { Metadata } from "next";
import { ProfileView } from "@/features/profile/components/ProfileView";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "My profile",
};

const ProfilePage = async () => {
  await requireSession();

  return (
    <>
      <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">My profile</h1>
      <p className="mt-1 mb-8 text-sm">Keep your details up to date, so people nearby can find you.</p>
      <ProfileView />
    </>
  );
};

export default ProfilePage;
