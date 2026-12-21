import Link from "next/link";
import { Logo } from "@/components/shared/Logo";

const NotFound = () => {
  return (
    <section className="cs_section flex flex-1 items-center">
      <div className="cs_container text-center">
        <Logo className="mb-6" />
        <p className="font-heading text-7xl font-bold text-(--cs_primary_color)">404</p>
        <h1 className="cs_section_title mt-2">This page could not be found</h1>
        <p className="cs_section_subtitle mx-auto">The link may be broken or the page may have moved.</p>
        <Link href="/" className="cs_btn cs_btn_style_1 mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
