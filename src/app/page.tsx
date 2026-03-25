import { HeroSection } from "@/components/sections/HeroSection";
import { PurposeSection } from "@/components/sections/PurposeSection";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Centro AYRE | Desarrollo Infantil, Psicología y Estimulación en Quito",
  description: "En Centro AYRE en Quito potenciamos el desarrollo integral de tu familia con servicios de estimulación temprana, psicología, fisioterapia y tareas dirigidas.",
  openGraph: {
    title: "Centro AYRE | Especialistas en Desarrollo Infantil en Quito",
    description: "Servicios especializados en estimulación temprana, psicología y fisioterapia pediátrica en un ambiente seguro y profesional en Quito.",
    url: "/",
  }
};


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
