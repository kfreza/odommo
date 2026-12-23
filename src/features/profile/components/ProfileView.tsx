"use client";

import { ErrorView } from "@/components/shared/ErrorView";
import { PageLoader } from "@/components/shared/PageLoader";
import { useProfile } from "../hooks/useProfile";
import { ProfileForm } from "./ProfileForm";

export const ProfileView = () => {
  const { data: profile, error, refetch } = useProfile();

  if (profile) return <ProfileForm profile={profile} />;
  if (error) return <ErrorView error={error} retry={refetch} />;
  return <PageLoader label="Loading your profile" />;
};
