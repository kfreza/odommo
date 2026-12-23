"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, LogIn } from "lucide-react";
import { toast } from "sonner";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clearApiToken } from "@/lib/api-client";
import { signIn } from "@/lib/auth-client";
import { fieldClass } from "@/lib/form";
import { goAfterAuth } from "@/lib/redirect";
import { loginSchema, type LoginFormValues } from "../auth.schema";
import { AuthSwitchLink } from "./AuthSwitchLink";

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const { data, error } = await signIn.email(values);

      if (error) {
        if (error.code === "INVALID_EMAIL_OR_PASSWORD") {
          // Does not say which one is wrong, so nobody can use this form to find registered emails
          setError("password", { message: "Email or password is incorrect" }, { shouldFocus: true });
          return;
        }
        toast.error(error.message ?? "Could not log you in. Please try again.");
        return;
      }

      clearApiToken();
      toast.success(`Welcome back, ${data.user.name}!`);
      goAfterAuth();
    } catch {
      toast.error("Could not reach the server. Check your connection and try again.");
    }
  };

  // method="post": if someone submits before the page's JavaScript is ready, the browser sends the form itself.
  // With the default GET the password would end up in the URL.
  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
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

      <button type="submit" disabled={isSubmitting} className="cs_btn cs_btn_style_1 mt-2 w-full">
        {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <LogIn className="size-4" />}
        {isSubmitting ? "Logging you in…" : "Log in"}
      </button>

      <p className="text-center text-sm">
        New to Odommo?{" "}
        <AuthSwitchLink href="/register">Join as a donor</AuthSwitchLink>
      </p>
    </form>
  );
};
