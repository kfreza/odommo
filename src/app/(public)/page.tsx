import Link from "next/link";
import { HeartPulse, Search } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { siteConfig } from "@/config/site";
import { BLOOD_GROUPS } from "@/constants";

// Temporary landing page; the full home page is built in Phase 3
const HomePage = () => {
  return (
    <section className="cs_section flex flex-1 items-center">
      <div className="cs_container text-center">
        <Logo className="mb-8" />
        <div>
          <span className="cs_section_eyebrow">
            <HeartPulse className="size-3.5" /> {siteConfig.tagline}
          </span>
        </div>
        <h1 className="cs_section_title mx-auto max-w-3xl md:text-5xl">
          Every drop you give keeps someone&apos;s story going
        </h1>
        <p className="cs_section_subtitle mx-auto">{siteConfig.description}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="cs_btn cs_btn_style_1">
            <HeartPulse className="size-4" /> Join as a donor
          </Link>
          <Link href="/search" className="cs_btn cs_btn_style_2">
            <Search className="size-4" /> Search donors
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {BLOOD_GROUPS.map((group) => (
            <span key={group} className="cs_blood_badge">
              {group}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePage;
