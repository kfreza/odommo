import { z } from "zod";
import { BLOOD_GROUPS } from "@/constants";
import { getUpazilasByDistrict } from "@/lib/geo";

export const AVATAR_MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const AVATAR_TYPES = ["image/png", "image/jpeg", "image/webp"];

const isFile = (value: unknown): value is File => typeof File !== "undefined" && value instanceof File;

const hasLetterAndNumber = (value: string) =>
  [...value].some((char) => char.toLowerCase() !== char.toUpperCase()) &&
  [...value].some((char) => char >= "0" && char <= "9");

export const passwordSchema = z
  .string("Please enter a password")
  .min(6, "Use at least 6 characters")
  .refine(hasLetterAndNumber, "Use at least one letter and one number");

export const donorFields = {
  name: z.string().trim().min(2, "Please enter your full name").max(60, "Keep the name under 60 characters"),
  bloodGroup: z.enum(BLOOD_GROUPS, "Please select your blood group"),
  district: z.string().min(1, "Please select your district"),
  upazila: z.string().min(1, "Please select your upazila"),
};

// Checked again on the server when BetterAuth creates the user (lib/auth.ts)
export const donorDetailsSchema = z
  .object({
    ...donorFields,
    image: z
      .url("The photo link is not valid")
      .refine((url) => url.startsWith("https://"), "The photo link must use https")
      .nullish(),
  })
  .refine(({ district, upazila }) => getUpazilasByDistrict(district).some((item) => item.name === upazila), {
    path: ["upazila"],
    message: "This upazila is not in the selected district",
  });

export const avatarSchema = z
  // abort: false keeps the other checks (like the password match) running when no photo is chosen,
  // so the type and size checks below must skip a missing file
  .custom<File>(isFile, { error: "Please choose a profile photo", abort: false })
  .refine((file) => !isFile(file) || AVATAR_TYPES.includes(file.type), "Use a JPG, PNG or WebP image")
  .refine((file) => !isFile(file) || file.size <= AVATAR_MAX_BYTES, "The photo must be 2 MB or smaller");

export const registerSchema = z
  .object({
    ...donorFields,
    email: z.email("Please enter a valid email address"),
    avatar: avatarSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
    // Check the match even while other fields still have errors
    when: ({ value }) => {
      const { password, confirmPassword } = value as { password?: unknown; confirmPassword?: unknown };
      return typeof password === "string" && typeof confirmPassword === "string" && confirmPassword.length > 0;
    },
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;

// Login only checks that both fields are filled; the password rules apply at sign-up
export const loginSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(1, "Please enter your password"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
