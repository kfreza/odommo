"use client";

import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";
import { AvatarPicker } from "@/components/shared/AvatarPicker";
import { BloodGroupSelect } from "@/components/shared/BloodGroupSelect";
import { LocationSelects } from "@/components/shared/LocationSelects";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fieldClass } from "@/lib/form";
import { registerSchema, type RegisterFormValues } from "../auth.schema";

export const RegisterForm = () => {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      district: "",
      upazila: "",
      password: "",
      confirmPassword: "",
    },
  });

  const [district, upazila] = useWatch({ control, name: ["district", "upazila"] });

  // TODO(Phase 4): upload the avatar to ImgBB and create the account with BetterAuth
  const onSubmit = () => {
    toast.info("Your details look good. Account creation is being connected and will be available soon.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div>
        <Label htmlFor="register-avatar" className="cs_form_label">
          Profile photo
        </Label>
        <Controller
          control={control}
          name="avatar"
          render={({ field }) => (
            <AvatarPicker
              id="register-avatar"
              file={field.value}
              onChange={(file) => field.onChange(file ?? undefined)}
              invalid={!!errors.avatar}
            />
          )}
        />
        {errors.avatar && <p className="cs_form_error">{errors.avatar.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="register-name" className="cs_form_label">
            Full name
          </Label>
          <Input
            id="register-name"
            autoComplete="name"
            className={fieldClass}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && <p className="cs_form_error">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="register-email" className="cs_form_label">
            Email
          </Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && <p className="cs_form_error">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="register-blood-group" className="cs_form_label">
          Blood group
        </Label>
        <Controller
          control={control}
          name="bloodGroup"
          render={({ field }) => (
            <BloodGroupSelect
              id="register-blood-group"
              value={field.value}
              onChange={field.onChange}
              invalid={!!errors.bloodGroup}
            />
          )}
        />
        {errors.bloodGroup && <p className="cs_form_error">{errors.bloodGroup.message}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <LocationSelects
          idPrefix="register"
          district={district}
          upazila={upazila}
          onDistrictChange={(value) => {
            setValue("district", value, { shouldValidate: true });
            setValue("upazila", "", { shouldValidate: false });
          }}
          onUpazilaChange={(value) => setValue("upazila", value, { shouldValidate: true })}
          districtError={errors.district?.message}
          upazilaError={errors.upazila?.message}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="register-password" className="cs_form_label">
            Password
          </Label>
          <PasswordInput
            id="register-password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          {errors.password ? (
            <p className="cs_form_error">{errors.password.message}</p>
          ) : (
            <p className="mt-1 text-xs">At least 6 characters, with a letter and a number</p>
          )}
        </div>
        <div>
          <Label htmlFor="register-confirm-password" className="cs_form_label">
            Confirm password
          </Label>
          <PasswordInput
            id="register-confirm-password"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && <p className="cs_form_error">{errors.confirmPassword.message}</p>}
        </div>
      </div>

      <button type="submit" className="cs_btn cs_btn_style_1 mt-2 w-full">
        <UserPlus className="size-4" /> Create account
      </button>

      <p className="text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-(--cs_primary_color) hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
};
