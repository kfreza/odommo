import { z } from "zod";
import { BLOOD_GROUPS, URGENCY_LEVELS } from "@/constants";
import { isPastInBangladesh } from "@/lib/date";
import { getUpazilasByDistrict } from "@/lib/geo";

// Zod skips form-wide checks while a field such as the blood group is empty; this runs them anyway
const always = () => true;

type SavedDate = { donationDate: string; donationTime: string };

// Pass the saved date when editing: it may stay as it is, even if it has already passed
export const getDonationRequestSchema = (saved?: SavedDate) =>
  z
    .object({
      recipientName: z.string().trim().min(2, "Please enter the recipient's name").max(60, "Keep it under 60 characters"),
      recipientDistrict: z.string().min(1, "Please select a district"),
      recipientUpazila: z.string().min(1, "Please select an upazila"),
      hospitalName: z.string().trim().min(2, "Please enter the hospital name").max(120, "Keep it under 120 characters"),
      fullAddress: z.string().trim().min(5, "Please enter the full address").max(200, "Keep it under 200 characters"),
      bloodGroup: z.enum(BLOOD_GROUPS, "Please select a blood group"),
      donationDate: z.string().min(1, "Please choose a date"),
      donationTime: z.string().min(1, "Please choose a time"),
      urgency: z.enum(URGENCY_LEVELS, "Please choose how urgent it is"),
      requestMessage: z
        .string()
        .trim()
        .min(10, "Please write at least 10 characters")
        .max(1000, "Keep the message under 1000 characters"),
    })
    .refine(
      ({ recipientDistrict, recipientUpazila }) =>
        !recipientUpazila || getUpazilasByDistrict(recipientDistrict).some((item) => item.name === recipientUpazila),
      { path: ["recipientUpazila"], message: "This upazila is not in the selected district", when: always },
    )
    .refine(
      ({ donationDate, donationTime }) => {
        const isUnchanged = donationDate === saved?.donationDate && donationTime === saved?.donationTime;
        return isUnchanged || !isPastInBangladesh(donationDate, donationTime);
      },
      { path: ["donationDate"], message: "The date and time must be in the future", when: always },
    );

export type DonationRequestFormValues = z.infer<ReturnType<typeof getDonationRequestSchema>>;
