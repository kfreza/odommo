import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSafeRedirect } from "@/lib/redirect";
import { getSessionUser } from "@/lib/session";

type RedirectIfLoggedInProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const SessionCheck = async ({ searchParams }: RedirectIfLoggedInProps) => {
  const user = await getSessionUser();
  if (user) {
    const { redirect: target } = await searchParams;
    redirect(getSafeRedirect(typeof target === "string" ? target : null));
  }
  return null;
};

// Sends people who are already logged in away from the login and register pages.
// Suspense lets the form show at once while the session is checked.
export const RedirectIfLoggedIn = (props: RedirectIfLoggedInProps) => (
  <Suspense fallback={null}>
    <SessionCheck {...props} />
  </Suspense>
);
