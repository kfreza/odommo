"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getErrorMessage } from "@/lib/api-client";
import { fieldClass, textareaClass } from "@/lib/form";
import { useApply } from "../hooks/useVolunteer";
import { volunteerSchema, type VolunteerFormValues } from "../volunteer.schema";
import { AVAILABILITIES, AVAILABILITY_LABELS } from "../volunteer.types";

export const VolunteerForm = () => {
  const { mutateAsync: apply } = useApply();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormValues>({ resolver: zodResolver(volunteerSchema), defaultValues: { reason: "" } });

  const onSubmit = async (values: VolunteerFormValues) => {
    try {
      await apply(values);
      toast.success("Your application has been sent. Thank you!");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="cs_card h-auto max-w-2xl gap-5 p-6 sm:p-8">
      <div>
        <Label htmlFor="volunteer-availability" className="cs_form_label">
          When can you help?
        </Label>
        <Controller
          control={control}
          name="availability"
          render={({ field }) => (
            <Select value={field.value ?? ""} onValueChange={field.onChange}>
              <SelectTrigger id="volunteer-availability" className={fieldClass} aria-invalid={!!errors.availability}>
                <SelectValue placeholder="Select your availability" />
              </SelectTrigger>
              <SelectContent>
                {AVAILABILITIES.map((item) => (
                  <SelectItem key={item} value={item}>
                    {AVAILABILITY_LABELS[item]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.availability && <p className="cs_form_error">{errors.availability.message}</p>}
      </div>

      <div>
        <Label htmlFor="volunteer-reason" className="cs_form_label">
          Why do you want to volunteer?
        </Label>
        <Textarea
          id="volunteer-reason"
          rows={5}
          placeholder="Tell us a little about yourself and how you would like to help."
          className={textareaClass}
          aria-invalid={!!errors.reason}
          {...register("reason")}
        />
        {errors.reason && <p className="cs_form_error">{errors.reason.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="cs_btn cs_btn_style_1 self-start">
        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
        {isSubmitting ? "Sending…" : "Send application"}
      </button>
    </form>
  );
};
