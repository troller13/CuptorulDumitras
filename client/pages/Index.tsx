import HeroSection from "@/components/sections/HeroSection";
import FeaturedCakesSection from "@/components/sections/FeaturedCakesSection";
import TutorialSection from "@/components/sections/FAQSection";
import FooterSection from "@/components/sections/FooterSections";
import CategoriesSection from "@/components/sections/CategoriesSection";

export default function Index() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <TutorialSection />
      <FooterSection />
    </>
  );
}
