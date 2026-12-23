import type { BloodGroup } from "@/constants";

export type Donor = {
  id: string;
  name: string;
  image: string | null;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  // Only sent to logged-in users
  email?: string;
};
