import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import { PATH_HEADER } from "@/constants";

// Quick first check: no session cookie → login page, remembering where the visitor wanted to go.
// The cookie is not verified here. requireSession() does the real check on every private page.
export const proxy = (request: NextRequest) => {
  const { pathname, search } = request.nextUrl;
  const path = `${pathname}${search}`;

  if (!getSessionCookie(request)) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", path);
    return NextResponse.redirect(loginUrl);
  }

  // Lets requireSession() build the same redirect when the cookie turns out to be expired
  const headers = new Headers(request.headers);
  headers.set(PATH_HEADER, path);
  return NextResponse.next({ request: { headers } });
};

// Private routes only. /donation-requests itself is public; its detail pages are not.
export const config = {
  matcher: ["/dashboard/:path*", "/funding/:path*", "/donation-requests/:id"],
};
