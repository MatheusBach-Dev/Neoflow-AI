import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import CompaniesCarousel from "@/components/landing/CompaniesCarousel";
import ServicesSection from "@/components/landing/ServicesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import PricingSection from "@/components/landing/PricingSection";
import FAQSection from "@/components/landing/FAQSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <CompaniesCarousel />
      <TestimonialsSection />
      <div className="py-8"></div>
      <div className="h-px bg-primary"></div>
      <ServicesSection />
      <div className="h-px bg-primary"></div>
      <PricingSection />
      <div className="h-px bg-primary"></div>
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
