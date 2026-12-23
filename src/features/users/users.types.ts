import type { Profile } from "@/features/profile/profile.types";

// The API sends admins the same fields a user sees on their own profile
export type User = Profile;
