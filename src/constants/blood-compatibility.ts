import { BLOOD_GROUPS, type BloodGroup } from "@/constants";

// Red blood cell compatibility (ABO + Rh). Hospitals always cross-match before a transfusion.
export const CAN_RECEIVE_FROM: Record<BloodGroup, BloodGroup[]> = {
  "O-": ["O-"],
  "O+": ["O+", "O-"],
  "A-": ["A-", "O-"],
  "A+": ["A+", "A-", "O+", "O-"],
  "B-": ["B-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"],
  "AB-": ["AB-", "A-", "B-", "O-"],
  "AB+": ["AB+", "AB-", "A+", "A-", "B+", "B-", "O+", "O-"],
};

// Groups a donor of `group` can give red cells to (the inverse of CAN_RECEIVE_FROM)
export const getCanDonateTo = (group: BloodGroup): BloodGroup[] =>
  BLOOD_GROUPS.filter((recipient) => CAN_RECEIVE_FROM[recipient].includes(group));
