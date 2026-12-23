import { z } from "zod";
import { BLOOD_GROUPS } from "@/constants";
import { DISTRICTS, getUpazilasByDistrict } from "@/lib/geo";

// Used by the form and to read a search back from the URL (?bloodGroup=&district=&upazila=&eligible=true)
export const donorSearchSchema = z
  .object({
    bloodGroup: z.enum(BLOOD_GROUPS, "Please select a blood group"),
    district: z
      .string()
      .min(1, "Please select a district")
      .refine((name) => DISTRICTS.some((item) => item.name === name), "Please select a district from the list"),
    // Empty means any upazila in the district
    upazila: z.string(),
    // Only donors whose waiting time after the last donation is over
    eligible: z.boolean(),
  })
  .refine(
    ({ district, upazila }) => !upazila || getUpazilasByDistrict(district).some((item) => item.name === upazila),
    { path: ["upazila"], message: "This upazila is not in the selected district" },
  );

export type DonorSearchValues = z.infer<typeof donorSearchSchema>;

// Reads a valid search from URL params, or null when there is none
export const parseSearchParams = (params: URLSearchParams): DonorSearchValues | null => {
  const result = donorSearchSchema.safeParse({
    bloodGroup: params.get("bloodGroup") ?? undefined,
    district: params.get("district") ?? "",
    upazila: params.get("upazila") ?? "",
    eligible: params.get("eligible") === "true",
  });
  return result.success ? result.data : null;
};

export const toSearchQuery = (values: DonorSearchValues) => {
  const params = new URLSearchParams({ bloodGroup: values.bloodGroup, district: values.district });
  if (values.upazila) params.set("upazila", values.upazila);
  if (values.eligible) params.set("eligible", "true");
  return params.toString();
};
