import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { siteConfig } from "@/config/site";
import { toTelHref } from "@/lib/format";
import { ContactForm } from "./ContactForm";

const { phone, email, address, hours } = siteConfig.contact;

const contactItems = [
  { icon: Phone, label: "Call us", value: phone, href: toTelHref(phone) },
  { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
  { icon: MapPin, label: "Office", value: address },
  { icon: Clock, label: "Open", value: hours },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="cs_section scroll-mt-20">
      <div className="cs_container">
        <Reveal>
          <SectionHeading
            eyebrow="Contact us"
            title="We are here to help"
            subtitle="Questions about donating, a request, or volunteering? Call us or send a message."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contactItems.map((item) => (
              <li key={item.label} className="cs_card flex-row items-center gap-4 p-5">
                <span className="cs_feature_icon">
                  <item.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wide uppercase">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-heading font-semibold break-words text-(--cs_heading_color) hover:text-(--cs_primary_color)"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-heading font-semibold text-(--cs_heading_color)">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <ContactForm />
        </div>
      </div>
    </section>
  );
};
