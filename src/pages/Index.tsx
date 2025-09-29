import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import FeaturedCars from '@/components/FeaturedCars';
import AdvancedFilters from '@/components/AdvancedFilters';
import CarComparison from '@/components/CarComparison';
import InteractiveGallery from '@/components/InteractiveGallery';
import Services from '@/components/Services';
import PricingTiers from '@/components/PricingTiers';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <AdvancedFilters />
      <FeaturedCars />
      <CarComparison />
      <InteractiveGallery />
      <Services />
      <PricingTiers />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
