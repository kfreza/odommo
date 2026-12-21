import Link from "next/link";
import { HeartPulse, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { Logo } from "@/components/shared/Logo";
import { footerLinkGroups } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { toTelHref } from "@/lib/format";

const { contact, socials } = siteConfig;

const socialLinks = [
  { label: "Facebook", href: socials.facebook, icon: FaFacebookF },
  { label: "X", href: socials.x, icon: FaXTwitter },
  { label: "Instagram", href: socials.instagram, icon: FaInstagram },
  { label: "YouTube", href: socials.youtube, icon: FaYoutube },
];

// With Cache Components, a time value must be cached explicitly
const getCurrentYear = async () => {
  "use cache";
  return new Date().getFullYear();
};

export const Footer = async () => {
  const year = await getCurrentYear();

  return (
    <footer className="cs_site_footer">
      {/* Call to action */}
      <div className="cs_container">
        <div className="cs_footer_cta">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white md:text-3xl">Ready to save a life?</h2>
            <p className="mt-2 text-red-100">One donation can help up to three people. Join the donors near you.</p>
          </div>
          <Link href="/register" className="cs_btn shrink-0 bg-white text-(--cs_primary_color) hover:bg-red-50">
            <HeartPulse className="size-4" /> Join as a donor
          </Link>
        </div>
      </div>

      {/* Links */}
      <div className="cs_container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteConfig.description}</p>
          <ul className="mt-6 flex gap-2">
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${social.label}`}
                  className="cs_social_link"
                >
                  <social.icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerLinkGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h3 className="cs_footer_title">{group.title}</h3>
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="cs_footer_link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="cs_footer_title">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={toTelHref(contact.phone)} className="cs_footer_link inline-flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-red-400" /> {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="cs_footer_link inline-flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-red-400" /> {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-red-400" /> {contact.address}
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="cs_container flex flex-col items-center justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}.</p>
        </div>
      </div>
    </footer>
  );
};
