import Link from "next/link";
import { ArrowRight, Droplet, HeartHandshake, UserPlus } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const steps = [
  {
    icon: UserPlus,
    title: "Create your profile",
    text: "Register with your blood group and location so people nearby can find you.",
  },
  {
    icon: HeartHandshake,
    title: "Request or respond",
    text: "Post a request when someone needs blood, or answer a request that matches your group.",
  },
  {
    icon: Droplet,
    title: "Donate and save a life",
    text: "Meet at the hospital, donate, and mark the request as done once the recipient is helped.",
  },
];

export const HowItWorksSection = () => {
  return (
    <section className="cs_section">
      <div className="cs_container">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Three steps from need to donation"
            subtitle="No paperwork and no waiting lists. Just people helping people in their own community."
          />
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.15} className="cs_step h-full">
                <span className="cs_step_number">{String(index + 1).padStart(2, "0")}</span>
                <span className="cs_feature_icon">
                  <step.icon className="size-6" />
                </span>
                <h3 className="cs_card_title mt-5">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <Link href="/donation-requests" className="cs_btn cs_btn_style_3">
            See open requests <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
