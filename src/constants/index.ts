export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;
export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export const DONATION_STATUSES = ["pending", "inprogress", "done", "canceled"] as const;
export type DonationStatus = (typeof DONATION_STATUSES)[number];

export const URGENCY_LEVELS = ["normal", "urgent", "critical"] as const;
export type UrgencyLevel = (typeof URGENCY_LEVELS)[number];

export const USER_ROLES = ["donor", "volunteer", "admin"] as const;
export type Role = (typeof USER_ROLES)[number];

export const USER_STATUSES = ["active", "blocked"] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

// Request header that carries the current path from proxy.ts to server components
export const PATH_HEADER = "x-odommo-path";
