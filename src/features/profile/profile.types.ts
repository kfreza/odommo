import type { BloodGroup, Role, UserStatus } from "@/constants";

export type Profile = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: Role;
  status: UserStatus;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  createdAt: string;
};
