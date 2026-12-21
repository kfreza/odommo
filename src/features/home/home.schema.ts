import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email address"),
  subject: z.string().trim().min(3, "Please add a short subject").max(100, "Keep the subject under 100 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters")
    .max(1000, "Keep the message under 1000 characters"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
