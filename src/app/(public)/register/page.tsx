import type { Metadata } from "next";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { RedirectIfLoggedIn } from "@/features/auth/components/RedirectIfLoggedIn";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export const metadata: Metadata = {
  title: "Join as a donor",
};

const RegisterPage = ({ searchParams }: PageProps<"/register">) => {
  return (
    <AuthLayout title="Join as a donor" subtitle="Create your donor profile. It takes less than two minutes.">
      <RedirectIfLoggedIn searchParams={searchParams} />
      <RegisterForm />
    </AuthLayout>
  );
};

export default RegisterPage;
