import { z } from "zod";
import { formatTaka } from "@/lib/format";

// The server has the same limits
const MIN_TAKA = 100;
const MAX_TAKA = 500_000;

export const fundSchema = z.object({
  amount: z
    .number("Please enter an amount")
    .int("Please enter whole taka")
    .min(MIN_TAKA, `The smallest amount is ${formatTaka(MIN_TAKA)}`)
    .max(MAX_TAKA, `The largest amount is ${formatTaka(MAX_TAKA)}`),
});

export type FundFormValues = z.infer<typeof fundSchema>;
