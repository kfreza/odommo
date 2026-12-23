import type { BloodGroup, DonationStatus, UrgencyLevel } from "@/constants";

export type DonationRequest = {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: BloodGroup;
  donationDate: string; // YYYY-MM-DD
  donationTime: string; // HH:mm
  requestMessage: string;
  urgency: UrgencyLevel;
  status: DonationStatus;
  donor: { id: string; name: string; email: string } | null;
  createdAt: string;
  updatedAt: string;
};

// What visitors see without logging in
export type PublicDonationRequest = Pick<
  DonationRequest,
  | "id"
  | "recipientName"
  | "recipientDistrict"
  | "recipientUpazila"
  | "bloodGroup"
  | "donationDate"
  | "donationTime"
  | "urgency"
>;
