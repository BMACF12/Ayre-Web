import { HeroSection } from "@/components/sections/HeroSection";
import { PurposeSection } from "@/components/sections/PurposeSection";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PurposeSection />
      <FeaturedServices />
      <StatsSection />
      <TestimonialsSection />
      <FinalCTASection />

      {/* Otras secciones se añadirán en las próximas tareas */}
    </main>
  );
}
