"use client";

import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { BloodGroupSelect } from "@/components/shared/BloodGroupSelect";
import { LocationSelects } from "@/components/shared/LocationSelects";
import { URGENCY_LABELS } from "@/components/shared/UrgencyBadge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { URGENCY_LEVELS } from "@/constants";
import { getErrorMessage } from "@/lib/api-client";
import { getTodayInBangladesh } from "@/lib/date";
import { fieldClass, textareaClass } from "@/lib/form";
import { getDonationRequestSchema, type DonationRequestFormValues } from "../donation-requests.schema";
import type { DonationRequest } from "../donation-requests.types";

type DonationRequestFormProps = {
  requester: { name: string; email: string };
  // Set when editing
  request?: DonationRequest;
  submitLabel: string;
  submittingLabel: string;
  // Saves the request and leaves the page; an error it throws is shown as a toast
  onSave: (values: DonationRequestFormValues) => Promise<void>;
};

const getDefaultValues = (request?: DonationRequest): Partial<DonationRequestFormValues> => ({
  recipientName: request?.recipientName ?? "",
  recipientDistrict: request?.recipientDistrict ?? "",
  recipientUpazila: request?.recipientUpazila ?? "",
  hospitalName: request?.hospitalName ?? "",
  fullAddress: request?.fullAddress ?? "",
  bloodGroup: request?.bloodGroup,
  donationDate: request?.donationDate ?? "",
  donationTime: request?.donationTime ?? "",
  urgency: request?.urgency ?? "normal",
  requestMessage: request?.requestMessage ?? "",
});

// Shared by the create and edit pages
export const DonationRequestForm = ({
  requester,
  request,
  submitLabel,
  submittingLabel,
  onSave,
}: DonationRequestFormProps) => {
  const [today] = useState(getTodayInBangladesh);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DonationRequestFormValues>({
    resolver: zodResolver(getDonationRequestSchema(request)),
    defaultValues: getDefaultValues(request),
  });

  const [district, upazila] = useWatch({ control, name: ["recipientDistrict", "recipientUpazila"] });

  const onSubmit = async (values: DonationRequestFormValues) => {
    try {
      await onSave(values);
      // Next.js keeps recently visited pages alive, so without this the next new request would start with the old text
      if (!request) reset(getDefaultValues());
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="cs_card h-auto gap-5 p-6 sm:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="request-requester-name" className="cs_form_label">
            Requester name
          </Label>
          <Input id="request-requester-name" className={fieldClass} value={requester.name} disabled readOnly />
        </div>
        <div>
          <Label htmlFor="request-requester-email" className="cs_form_label">
            Requester email
          </Label>
          <Input id="request-requester-email" className={fieldClass} value={requester.email} disabled readOnly />
        </div>

        <div>
          <Label htmlFor="request-recipient-name" className="cs_form_label">
            Recipient name
          </Label>
          <Input
            id="request-recipient-name"
            className={fieldClass}
            aria-invalid={!!errors.recipientName}
            {...register("recipientName")}
          />
          {errors.recipientName && <p className="cs_form_error">{errors.recipientName.message}</p>}
        </div>
        <div>
          <Label htmlFor="request-blood-group" className="cs_form_label">
            Blood group needed
          </Label>
          <Controller
            control={control}
            name="bloodGroup"
            render={({ field }) => (
              <BloodGroupSelect
                id="request-blood-group"
                value={field.value}
                onChange={field.onChange}
                invalid={!!errors.bloodGroup}
              />
            )}
          />
          {errors.bloodGroup && <p className="cs_form_error">{errors.bloodGroup.message}</p>}
        </div>

        <LocationSelects
          idPrefix="request"
          districtLabel="Recipient district"
          upazilaLabel="Recipient upazila"
          district={district}
          upazila={upazila}
          onDistrictChange={(value) => {
            setValue("recipientDistrict", value, { shouldValidate: true });
            setValue("recipientUpazila", "");
          }}
          onUpazilaChange={(value) => setValue("recipientUpazila", value, { shouldValidate: true })}
          districtError={errors.recipientDistrict?.message}
          upazilaError={errors.recipientUpazila?.message}
        />

        <div>
          <Label htmlFor="request-hospital" className="cs_form_label">
            Hospital name
          </Label>
          <Input
            id="request-hospital"
            placeholder="Dhaka Medical College Hospital"
            className={fieldClass}
            aria-invalid={!!errors.hospitalName}
            {...register("hospitalName")}
          />
          {errors.hospitalName && <p className="cs_form_error">{errors.hospitalName.message}</p>}
        </div>
        <div>
          <Label htmlFor="request-address" className="cs_form_label">
            Full address
          </Label>
          <Input
            id="request-address"
            placeholder="Zahir Raihan Road, Dhaka"
            className={fieldClass}
            aria-invalid={!!errors.fullAddress}
            {...register("fullAddress")}
          />
          {errors.fullAddress && <p className="cs_form_error">{errors.fullAddress.message}</p>}
        </div>

        <div>
          <Label htmlFor="request-date" className="cs_form_label">
            Donation date
          </Label>
          <Input
            id="request-date"
            type="date"
            min={today}
            className={fieldClass}
            aria-invalid={!!errors.donationDate}
            {...register("donationDate")}
          />
          {errors.donationDate && <p className="cs_form_error">{errors.donationDate.message}</p>}
        </div>
        <div>
          <Label htmlFor="request-time" className="cs_form_label">
            Donation time
          </Label>
          <Input
            id="request-time"
            type="time"
            className={fieldClass}
            aria-invalid={!!errors.donationTime}
            {...register("donationTime")}
          />
          {errors.donationTime && <p className="cs_form_error">{errors.donationTime.message}</p>}
        </div>
      </div>

      <fieldset>
        <legend className="cs_form_label">How urgent is it?</legend>
        <div className="grid grid-cols-3 gap-2 sm:max-w-md">
          {URGENCY_LEVELS.map((level) => (
            <label key={level} className="cs_choice">
              <input type="radio" value={level} className="sr-only" {...register("urgency")} />
              {URGENCY_LABELS[level]}
            </label>
          ))}
        </div>
        <p className="mt-1.5 text-xs">Critical and urgent requests are shown to donors first.</p>
        {errors.urgency && <p className="cs_form_error">{errors.urgency.message}</p>}
      </fieldset>

      <div>
        <Label htmlFor="request-message" className="cs_form_label">
          Request message
        </Label>
        <Textarea
          id="request-message"
          rows={5}
          placeholder="Why is blood needed? Add anything a donor should know."
          className={textareaClass}
          aria-invalid={!!errors.requestMessage}
          {...register("requestMessage")}
        />
        {errors.requestMessage && <p className="cs_form_error">{errors.requestMessage.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="cs_btn cs_btn_style_1 self-start">
        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
        {isSubmitting ? submittingLabel : submitLabel}
      </button>
    </form>
  );
};
