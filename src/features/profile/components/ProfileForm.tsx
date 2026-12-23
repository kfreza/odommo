"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarClock, CircleCheck, LoaderCircle, Pencil, Save, X } from "lucide-react";
import { toast } from "sonner";
import { AvatarPicker } from "@/components/shared/AvatarPicker";
import { BloodGroupSelect } from "@/components/shared/BloodGroupSelect";
import { LocationSelects } from "@/components/shared/LocationSelects";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/api-client";
import { useSession } from "@/lib/auth-client";
import { formatDate, getTodayInBangladesh } from "@/lib/date";
import { fieldClass } from "@/lib/form";
import { uploadImage } from "@/lib/upload-image";
import { useUpdateProfile } from "../hooks/useProfile";
import { profileSchema, type ProfileFormValues } from "../profile.schema";
import type { Profile } from "../profile.types";

const toFormValues = ({ name, bloodGroup, district, upazila, lastDonationDate }: Profile): ProfileFormValues => ({
  name,
  bloodGroup,
  district,
  upazila,
  lastDonationDate: lastDonationDate ?? "",
  avatar: undefined,
});

// Read-only until Edit is pressed; Save stores the changes and locks the form again
export const ProfileForm = ({ profile }: { profile: Profile }) => {
  const router = useRouter();
  const { mutateAsync: updateProfile } = useUpdateProfile();
  const { refetch: refetchSession } = useSession();
  const [isEditing, setIsEditing] = useState(false);
  const [today] = useState(getTodayInBangladesh);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: toFormValues(profile),
  });

  const [district, upazila] = useWatch({ control, name: ["district", "upazila"] });
  const isLocked = !isEditing || isSubmitting;

  const startEditing = () => {
    reset(toFormValues(profile));
    setIsEditing(true);
  };

  const cancelEditing = () => {
    reset(toFormValues(profile));
    setIsEditing(false);
  };

  const onSubmit = async ({ avatar, lastDonationDate, ...values }: ProfileFormValues) => {
    try {
      const image = avatar ? await uploadImage(avatar) : undefined;
      const updated = await updateProfile({ ...values, lastDonationDate: lastDonationDate || null, image });

      reset(toFormValues(updated));
      setIsEditing(false);
      toast.success("Your profile has been updated.");

      // The sidebar (server) and the navbar (session) also show the name and photo
      router.refresh();
      refetchSession();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="cs_card h-auto gap-6 p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Label htmlFor="profile-avatar" className="cs_form_label">
            Profile photo
          </Label>
          <Controller
            control={control}
            name="avatar"
            render={({ field }) => (
              <AvatarPicker
                id="profile-avatar"
                file={field.value}
                currentUrl={profile.image}
                readOnly={isLocked}
                onChange={(file) => field.onChange(file ?? undefined)}
                invalid={!!errors.avatar}
              />
            )}
          />
          {errors.avatar && <p className="cs_form_error">{errors.avatar.message}</p>}
        </div>

        {/* Keys stop React from turning the clicked Edit button into the Save button, which would submit the form */}
        {isEditing ? (
          <div key="editing" className="flex gap-2">
            <button type="button" onClick={cancelEditing} disabled={isSubmitting} className="cs_btn cs_btn_style_2">
              <X className="size-4" /> Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="cs_btn cs_btn_style_1">
              {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
              {isSubmitting ? "Saving…" : "Save"}
            </button>
          </div>
        ) : (
          <button key="viewing" type="button" onClick={startEditing} className="cs_btn cs_btn_style_1">
            <Pencil className="size-4" /> Edit
          </button>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="profile-name" className="cs_form_label">
            Full name
          </Label>
          <Input
            id="profile-name"
            autoComplete="name"
            className={fieldClass}
            disabled={isLocked}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && <p className="cs_form_error">{errors.name.message}</p>}
        </div>

        <div>
          <Label htmlFor="profile-email" className="cs_form_label">
            Email
          </Label>
          <Input id="profile-email" type="email" className={fieldClass} value={profile.email} disabled readOnly />
          {isEditing && <p className="mt-1 text-xs">Your email cannot be changed</p>}
        </div>

        <LocationSelects
          idPrefix="profile"
          district={district}
          upazila={upazila}
          disabled={isLocked}
          onDistrictChange={(value) => {
            setValue("district", value, { shouldValidate: true });
            setValue("upazila", "");
          }}
          onUpazilaChange={(value) => setValue("upazila", value, { shouldValidate: true })}
          districtError={errors.district?.message}
          upazilaError={errors.upazila?.message}
        />

        <div>
          <Label htmlFor="profile-blood-group" className="cs_form_label">
            Blood group
          </Label>
          <Controller
            control={control}
            name="bloodGroup"
            render={({ field }) => (
              <BloodGroupSelect
                id="profile-blood-group"
                value={field.value}
                onChange={field.onChange}
                disabled={isLocked}
                invalid={!!errors.bloodGroup}
              />
            )}
          />
          {errors.bloodGroup && <p className="cs_form_error">{errors.bloodGroup.message}</p>}
        </div>

        <div>
          <Label htmlFor="profile-last-donation" className="cs_form_label">
            Last blood donation (optional)
          </Label>
          <Input
            id="profile-last-donation"
            type="date"
            max={today}
            className={fieldClass}
            disabled={isLocked}
            aria-invalid={!!errors.lastDonationDate}
            {...register("lastDonationDate")}
          />
          {errors.lastDonationDate && <p className="cs_form_error">{errors.lastDonationDate.message}</p>}
          {isEditing ? (
            <p className="mt-1 text-xs">Leave it empty if you have never donated.</p>
          ) : (
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-(--cs_heading_color)">
              {profile.nextDonationDate ? (
                <>
                  <CalendarClock className="size-4 shrink-0 text-amber-700" /> You can donate again from{" "}
                  {formatDate(profile.nextDonationDate)}
                </>
              ) : (
                <>
                  <CircleCheck className="size-4 shrink-0 text-green-700" /> You can donate now
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </form>
  );
};
