import { Activity, ClipboardPlus, HandHeart, MapPin } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const features = [
  {
    icon: MapPin,
    title: "Donors close to you",
    text: "Search by blood group, district and upazila to reach donors who can get to the hospital quickly.",
  },
  {
    icon: ClipboardPlus,
    title: "Request in minutes",
    text: "Share the recipient, hospital, date and time once. Your request is visible to every donor right away.",
  },
  {
    icon: HandHeart,
    title: "Volunteers on your side",
    text: "Volunteers watch new requests and keep their status up to date, so nothing is left waiting.",
  },
  {
    icon: Activity,
    title: "Follow every step",
    text: "See each request move from pending to in progress to done, along with who stepped up to donate.",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="cs_section bg-(--cs_card_color)">
      <div className="cs_container">
        <Reveal>
          <SectionHeading
            eyebrow="Why Odommo"
            title="Built for the moment blood is needed"
            subtitle="Finding the right blood group at the right time is stressful. Odommo keeps donors, requests and volunteers in one place."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.1}>
              <article className="cs_card">
                <span className="cs_feature_icon">
                  <feature.icon className="size-6" />
                </span>
                <h3 className="cs_card_title mt-5">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{feature.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
