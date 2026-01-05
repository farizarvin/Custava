import { HeroSection } from '../components/HeroSection';
import { BeforeAfterShowcase } from '../components/BeforeAfterShowcase';
import { FeaturesSection } from '../components/FeaturesSection';
import { PortfolioCarousel } from '../components/PortfolioCarousel';
import { PricingSection } from '../components/PricingSection';
import { OrderForm } from '../components/OrderForm';

export function HomePage() {
  return (
    <main>
      <div id="home">
        <HeroSection />
      </div>
      
      <BeforeAfterShowcase />
      
      <div id="features">
        <FeaturesSection />
      </div>
      
      <div id="portfolio">
        <PortfolioCarousel />
      </div>
      
      <div id="pricing">
        <PricingSection />
      </div>
      
      <OrderForm />
    </main>
  );
}
