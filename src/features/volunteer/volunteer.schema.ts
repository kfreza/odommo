import { z } from "zod";
import { AVAILABILITIES } from "./volunteer.types";

export const volunteerSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters")
    .max(500, "Keep it under 500 characters"),
  availability: z.enum(AVAILABILITIES, "Please choose when you are available"),
});

export type VolunteerFormValues = z.infer<typeof volunteerSchema>;
