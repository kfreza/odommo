const DEFAULT_REDIRECT = "/dashboard";
const AUTH_PAGES = ["/login", "/register"];

// Any fixed origin works: it only shows whether the value points outside this site
const PLACEHOLDER_ORIGIN = "http://odommo.internal";

// Returns the ?redirect= value only when it is a path on this site.
// Without this check, a link like /login?redirect=https://evil.example could send people to a fake page.
export const getSafeRedirect = (value: string | null | undefined): string => {
  if (!value?.startsWith("/")) return DEFAULT_REDIRECT;

  let url: URL;
  try {
    url = new URL(value, PLACEHOLDER_ORIGIN);
  } catch {
    return DEFAULT_REDIRECT;
  }

  // "//evil.example" and "/\evil.example" are read as another site by browsers
  if (url.origin !== PLACEHOLDER_ORIGIN || url.pathname.startsWith("//")) return DEFAULT_REDIRECT;
  // Going back to a login page after logging in makes no sense
  if (AUTH_PAGES.includes(url.pathname)) return DEFAULT_REDIRECT;

  return `${url.pathname}${url.search}${url.hash}`;
};
