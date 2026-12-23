export type NavLink = {
  label: string;
  href: string;
};

// Links shown to everyone in the public navbar
export const publicNavLinks: NavLink[] = [{ label: "Donation requests", href: "/donation-requests" }];

// Added to the navbar after login
export const privateNavLinks: NavLink[] = [{ label: "Funding", href: "/funding" }];

// Footer link columns
export const footerLinkGroups: { title: string; links: NavLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Donation requests", href: "/donation-requests" },
      { label: "Search donors", href: "/search" },
      { label: "Funding", href: "/funding" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Join as a donor", href: "/register" },
      { label: "Login", href: "/login" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Contact us", href: "/#contact" },
    ],
  },
];
