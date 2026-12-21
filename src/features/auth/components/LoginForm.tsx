"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import { toast } from "sonner";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fieldClass } from "@/lib/form";
import { loginSchema, type LoginFormValues } from "../auth.schema";

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // TODO(Phase 4): sign in with BetterAuth and go back to ?redirect= or the dashboard
  const onSubmit = () => {
    toast.info("Your details look good. Logging in is being connected and will be available soon.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div>
        <Label htmlFor="login-email" className="cs_form_label">
          Email
        </Label>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          className={fieldClass}
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email && <p className="cs_form_error">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="login-password" className="cs_form_label">
          Password
        </Label>
        <PasswordInput
          id="login-password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          {...register("password")}
        />
        {errors.password && <p className="cs_form_error">{errors.password.message}</p>}
      </div>

      <button type="submit" className="cs_btn cs_btn_style_1 mt-2 w-full">
        <LogIn className="size-4" /> Log in
      </button>

      <p className="text-center text-sm">
        New to Odommo?{" "}
        <Link href="/register" className="font-semibold text-(--cs_primary_color) hover:underline">
          Join as a donor
        </Link>
      </p>
    </form>
  );
};
