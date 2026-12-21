import { CompatibilitySection } from "@/features/home/components/CompatibilitySection";
import { ContactSection } from "@/features/home/components/ContactSection";
import { FeaturesSection } from "@/features/home/components/FeaturesSection";
import { HeroSection } from "@/features/home/components/HeroSection";
import { HowItWorksSection } from "@/features/home/components/HowItWorksSection";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CompatibilitySection />
      <ContactSection />
    </>
  );
};

export default HomePage;
