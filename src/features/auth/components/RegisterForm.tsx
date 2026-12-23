"use client";

import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { AvatarPicker } from "@/components/shared/AvatarPicker";
import { BloodGroupSelect } from "@/components/shared/BloodGroupSelect";
import { LocationSelects } from "@/components/shared/LocationSelects";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clearApiToken } from "@/lib/api-client";
import { signUp } from "@/lib/auth-client";
import { fieldClass } from "@/lib/form";
import { goAfterAuth } from "@/lib/redirect";
import { uploadImage } from "@/lib/upload-image";
import { registerSchema, type RegisterFormValues } from "../auth.schema";
import { AuthSwitchLink } from "./AuthSwitchLink";

export const RegisterForm = () => {
  // Remembers the last upload, so trying again (e.g. after a taken email) does not upload the photo twice
  const [uploadedPhoto, setUploadedPhoto] = useState<{ file: File; url: string } | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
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

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      let photoUrl = uploadedPhoto?.file === values.avatar ? uploadedPhoto.url : null;
      if (!photoUrl) {
        photoUrl = await uploadImage(values.avatar);
        setUploadedPhoto({ file: values.avatar, url: photoUrl });
      }

      const { error } = await signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        image: photoUrl,
        bloodGroup: values.bloodGroup,
        district: values.district,
        upazila: values.upazila,
      });

      if (error) {
        if (error.code?.startsWith("USER_ALREADY_EXISTS")) {
          setError("email", { message: "This email already has an account. Try logging in." }, { shouldFocus: true });
          return;
        }
        toast.error(error.message ?? "Your account could not be created. Please try again.");
        return;
      }

      clearApiToken();
      toast.success("Welcome to Odommo! Your account is ready.");
      goAfterAuth();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  // method="post": if someone submits before the page's JavaScript is ready, the browser sends the form itself.
  // With the default GET the password would end up in the URL.
  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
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

      <button type="submit" disabled={isSubmitting} className="cs_btn cs_btn_style_1 mt-2 w-full">
        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <UserPlus className="size-4" />}
        {isSubmitting ? "Creating your account…" : "Create account"}
      </button>

      <p className="text-center text-sm">
        Already have an account?{" "}
        <AuthSwitchLink href="/login">Log in</AuthSwitchLink>
      </p>
    </form>
  );
};
