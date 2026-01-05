import HeroSection from "@/components/sections/HeroSection";
import BeforeAfterShowcase from "@/components/sections/BeforeAfterShowcase";
import FeaturesSection from "@/components/sections/FeaturesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import PricingSection from "@/components/sections/PricingSection";
import OrderSection from "@/components/sections/OrderSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BeforeAfterShowcase />
      <FeaturesSection />
      <PortfolioSection />
      <PricingSection />
      <OrderSection />
      <Footer />
    </>
  );
}
