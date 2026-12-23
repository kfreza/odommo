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
  lastDonationDate: string | null; // YYYY-MM-DD
  nextDonationDate: string | null; // null: can donate now
  createdAt: string;
};
