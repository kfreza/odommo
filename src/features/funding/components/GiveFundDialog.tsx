"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink, HandCoins, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { fieldClass } from "@/lib/form";
import { formatTaka } from "@/lib/format";
import { cn } from "@/lib/utils";
import { fundSchema, type FundFormValues } from "../funding.schema";
import { useCreateCheckout } from "../hooks/useFunding";

const SUGGESTED_AMOUNTS = [200, 500, 1000, 5000];

// Asks for an amount, then opens Stripe's payment page. Card details are never typed on this site.
export const GiveFundDialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutateAsync: createCheckout } = useCreateCheckout();
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FundFormValues>({ resolver: zodResolver(fundSchema), defaultValues: { amount: 500 } });
  const amount = useWatch({ control, name: "amount" });

  const onSubmit = async (values: FundFormValues) => {
    try {
      window.location.assign(await createCheckout(values.amount));
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !isSubmitting && setIsOpen(open)}>
      <DialogTrigger asChild>
        <button type="button" className="cs_btn cs_btn_style_1">
          <HandCoins className="size-4" /> Give fund
        </button>
      </DialogTrigger>
      <DialogContent className="rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-(--cs_heading_color)">Support Odommo</DialogTitle>
          <DialogDescription>You will pay safely on Stripe&apos;s page and then come back here.</DialogDescription>
        </DialogHeader>
        <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
          <div className="grid grid-cols-4 gap-2">
            {SUGGESTED_AMOUNTS.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={amount === item}
                onClick={() => setValue("amount", item, { shouldValidate: true })}
                className={cn("cs_group_btn min-w-0 px-1 text-sm", amount === item && "cs_group_btn_active")}
              >
                {formatTaka(item)}
              </button>
            ))}
          </div>
          <div>
            <Label htmlFor="fund-amount" className="cs_form_label">
              Amount in taka
            </Label>
            <Input
              id="fund-amount"
              type="number"
              inputMode="numeric"
              step={1}
              className={fieldClass}
              aria-invalid={!!errors.amount}
              {...register("amount", { valueAsNumber: true })}
            />
            {errors.amount && <p className="cs_form_error">{errors.amount.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="cs_btn cs_btn_style_1 w-full">
            {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <ExternalLink className="size-4" />}
            {isSubmitting ? "Opening Stripe…" : "Continue to payment"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
