import { z } from "zod";
import { avatarSchema, donorFields } from "@/features/auth/auth.schema";

// Email is shown in the form but is not part of the schema: it can never be changed
export const profileSchema = z.object({
  ...donorFields,
  // Only set when the user picks a new photo
  avatar: avatarSchema.optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
