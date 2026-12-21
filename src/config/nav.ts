export type NavLink = {
  label: string;
  href: string;
};

// Links shown to everyone in the public navbar
export const publicNavLinks: NavLink[] = [{ label: "Donation requests", href: "/donation-requests" }];
