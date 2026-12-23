import Link from "next/link";
import { CalendarDays, CircleCheck, HeartPulse, Hospital, MapPin, Search } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BLOOD_GROUPS } from "@/constants";
import { DISTRICTS, UPAZILAS } from "@/lib/geo";

const coverage = [
  { value: DISTRICTS.length, label: "Districts" },
  { value: UPAZILAS.length, label: "Upazilas" },
  { value: BLOOD_GROUPS.length, label: "Blood groups" },
];

export const HeroSection = () => {
  return (
    <section className="cs_hero">
      <div className="cs_container grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        {/* Copy */}
        <div className="cs_rise text-center lg:text-left">
          <span className="cs_section_eyebrow">
            <HeartPulse className="size-3.5" /> {siteConfig.tagline}
          </span>
          <h1 className="cs_hero_title">
            Every drop you give keeps <span className="text-(--cs_primary_color)">someone&apos;s story</span> going
          </h1>
          <p className="cs_section_subtitle mx-auto lg:mx-0">
            Find willing donors in your own district and upazila, post an urgent request in minutes, and let
            volunteers help it reach the right people.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href="/register" className="cs_btn cs_btn_style_1">
              <HeartPulse className="size-4" /> Join as a donor
            </Link>
            <Link href="/search" className="cs_btn cs_btn_style_2">
              <Search className="size-4" /> Search donors
            </Link>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-(--cs_border_color) max-lg:mx-auto">
            {coverage.map((item) => (
              <div key={item.label} className="flex flex-col justify-between px-3 first:pl-0">
                <dt className="text-xs font-medium tracking-wide text-(--cs_body_color) uppercase">{item.label}</dt>
                <dd className="font-heading text-2xl font-bold text-(--cs_heading_color) md:text-3xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Illustration: an example request card */}
        <div className="cs_rise relative mx-auto w-full max-w-md [animation-delay:150ms]" aria-hidden="true">
          <div className="cs_hero_glow" />

          <div className="cs_hero_card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-(--cs_primary_color) uppercase">Example request</p>
                <p className="mt-1 font-heading text-xl font-semibold text-(--cs_heading_color)">Blood needed today</p>
              </div>
              <span className="cs_blood_badge min-w-14 py-2 text-lg">O-</span>
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Hospital className="size-4 shrink-0 text-(--cs_primary_color)" /> Dhaka Medical College Hospital
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-(--cs_primary_color)" /> Shahbag, Dhaka
              </li>
              <li className="flex items-center gap-3">
                <CalendarDays className="size-4 shrink-0 text-(--cs_primary_color)" /> Today, 4:30 PM
              </li>
            </ul>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-(--cs_muted_bg)">
              <div className="cs_grow h-full w-2/3 rounded-full bg-(--cs_primary_color)" />
            </div>
            <p className="mt-2 text-xs">A donor is on the way</p>
          </div>

          <div className="cs_hero_badge cs_float">
            <span className="flex size-9 items-center justify-center rounded-full bg-green-100 text-(--cs_success_color)">
              <CircleCheck className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-(--cs_heading_color)">Donor confirmed</p>
              <p className="text-xs">Request moved to in progress</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
