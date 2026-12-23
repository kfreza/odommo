export const VOLUNTEER_STATUSES = ["pending", "approved", "rejected"] as const;
export type VolunteerStatus = (typeof VOLUNTEER_STATUSES)[number];

export const VOLUNTEER_STATUS_LABELS: Record<VolunteerStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

export const AVAILABILITIES = ["weekdays", "weekends", "evenings", "anytime"] as const;
export type Availability = (typeof AVAILABILITIES)[number];

export const AVAILABILITY_LABELS: Record<Availability, string> = {
  weekdays: "Weekdays",
  weekends: "Weekends",
  evenings: "Evenings",
  anytime: "Any time",
};

export type VolunteerApplication = {
  id: string;
  userId: string;
  name: string;
  email: string;
  reason: string;
  availability: Availability;
  status: VolunteerStatus;
  createdAt: string;
  updatedAt: string;
};
