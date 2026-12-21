import type { Metadata } from "next";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
};

const LoginPage = () => {
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to manage your requests and respond to people who need blood."
      panelTitle="Someone nearby may need you today."
    >
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;
