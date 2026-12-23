import { z } from "zod";
import { avatarSchema, donorFields } from "@/features/auth/auth.schema";
import { getTodayInBangladesh } from "@/lib/date";

// Email is shown in the form but is not part of the schema: it can never be changed
export const profileSchema = z.object({
  ...donorFields,
  // Empty means never donated, or not remembered
  lastDonationDate: z.string().refine((date) => date <= getTodayInBangladesh(), "This date is in the future"),
  // Only set when the user picks a new photo
  avatar: avatarSchema.optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
