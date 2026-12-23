import type { BloodGroup } from "@/constants";

export type Donor = {
  id: string;
  name: string;
  image: string | null;
  bloodGroup: BloodGroup;
  district: string;
  upazila: string;
  nextDonationDate: string | null; // null: can donate now, as far as we know
  // Only sent to logged-in users
  email?: string;
};
