"use client";

import { useQuery } from "@tanstack/react-query";
import { ErrorView } from "@/components/shared/ErrorView";
import { PageLoader } from "@/components/shared/PageLoader";
import { getProfile, PROFILE_QUERY_KEY } from "../profile.api";
import { ProfileForm } from "./ProfileForm";

export const ProfileView = () => {
  const { data: profile, error, refetch } = useQuery({ queryKey: PROFILE_QUERY_KEY, queryFn: getProfile });

  if (profile) return <ProfileForm profile={profile} />;
  if (error) return <ErrorView error={error} retry={refetch} />;
  return <PageLoader label="Loading your profile" />;
};
