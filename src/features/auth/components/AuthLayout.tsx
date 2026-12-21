import type { ReactNode } from "react";
import { CircleCheck } from "lucide-react";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  // Heading on the red brand panel (large screens only)
  panelTitle?: string;
  children: ReactNode;
};

const promises = [
  "Your blood group and area help people nearby find you",
  "You decide which requests to answer",
  "Update your profile any time from your dashboard",
];

// Two-panel card shared by the login and register pages
export const AuthLayout = ({
  title,
  subtitle,
  panelTitle = "One profile. Many lives you can help.",
  children,
}: AuthLayoutProps) => {
  return (
    <section className="cs_section py-10 md:py-16">
      <div className="cs_container">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-(--cs_border_color) bg-(--cs_card_color) shadow-xl shadow-red-900/5 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Brand panel */}
          <aside className="cs_auth_panel">
            <p className="text-sm font-semibold tracking-wide text-red-100 uppercase">Odommo donor network</p>
            <h2 className="mt-3 font-heading text-3xl leading-tight font-bold text-white">{panelTitle}</h2>
            <ul className="mt-8 space-y-4">
              {promises.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-red-50">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-white" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>

          {/* Form */}
          <div className="p-6 sm:p-10">
            <h1 className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">{title}</h1>
            <p className="mt-2 text-sm">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
};
