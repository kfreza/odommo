"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type AuthSwitchLinkProps = {
  href: "/login" | "/register";
  children: string;
};

const linkClass = "font-semibold text-(--cs_primary_color) hover:underline";

const LinkWithRedirect = ({ href, children }: AuthSwitchLinkProps) => {
  const redirect = useSearchParams().get("redirect");

  return (
    <Link href={redirect ? `${href}?redirect=${encodeURIComponent(redirect)}` : href} className={linkClass}>
      {children}
    </Link>
  );
};

// Link between login and register that keeps ?redirect=, so a new donor still lands on the page they wanted
export const AuthSwitchLink = (props: AuthSwitchLinkProps) => (
  <Suspense
    fallback={
      <Link href={props.href} className={linkClass}>
        {props.children}
      </Link>
    }
  >
    <LinkWithRedirect {...props} />
  </Suspense>
);
