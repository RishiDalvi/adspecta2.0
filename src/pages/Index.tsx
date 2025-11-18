import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import LocationsCarousel from "@/components/LocationsCarousel";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <LocationsCarousel />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
