import type { Metadata } from "next";
import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { RedirectIfLoggedIn } from "@/features/auth/components/RedirectIfLoggedIn";

export const metadata: Metadata = {
  title: "Log in",
};

const LoginPage = ({ searchParams }: PageProps<"/login">) => {
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to manage your requests and respond to people who need blood."
      panelTitle="Someone nearby may need you today."
    >
      <RedirectIfLoggedIn searchParams={searchParams} />
      <LoginForm />
    </AuthLayout>
  );
};

export default LoginPage;
