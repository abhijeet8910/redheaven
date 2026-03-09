import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
// Import other sections here as they are built
import FeaturedDishes from "@/components/sections/FeaturedDishes";
import AboutSection from "@/components/sections/AboutSection";
import MenuSection from "@/components/sections/MenuSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PartyHallSection from "@/components/sections/PartyHallSection";
import LocationSection from "@/components/sections/LocationSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-brand-black)] text-white">
      <Navbar />

      {/* Sections */}
      <HeroSection />
      <FeaturedDishes />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <PartyHallSection />
      <LocationSection />
      <ContactSection />

      <Footer />
    </main>
  );
}
