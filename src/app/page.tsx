import HeroSection from "@/components/ui/Hero";
import StatsCounter from "@/components/ui/StatsCounter";
import DoctorsGrid from "@/components/ui/DoctorsGrid";
import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import FaqAccordion from "@/components/ui/FaqAccordion";
import TrustBadges from "@/components/ui/TrustBadges";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StatsCounter />
      <DoctorsGrid />
      <TrustBadges />
      <TestimonialCarousel />
      <FaqAccordion />
    </main>
  );
}
