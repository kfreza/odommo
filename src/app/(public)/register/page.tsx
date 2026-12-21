import type { Metadata } from "next";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export const metadata: Metadata = {
  title: "Join as a donor",
};

const RegisterPage = () => {
  return (
    <AuthLayout title="Join as a donor" subtitle="Create your donor profile. It takes less than two minutes.">
      <RegisterForm />
    </AuthLayout>
  );
};

export default RegisterPage;
