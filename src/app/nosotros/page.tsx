import { Metadata } from "next";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FadeIn, ScrollReveal } from "@/components/animations";
import { MisionVisionSection } from "@/components/sections/MisionVisionSection";
import { PedagogicalApproachSection } from "@/components/sections/PedagogicalApproachSection";
import { Users2 } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Nosotros | Centro AYRE",
    description: "Conoce nuestra historia, misión y los valores que nos mueven a mejorar la calidad de vida de las familias a través de un acompañamiento integral.",
};

export default function NosotrosPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Nosotros ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-12 lg:pt-40 lg:pb-16 overflow-hidden bg-ayre-950 text-white">
                <div className="absolute right-0 bottom-0 w-full h-[500px] bg-[radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.15),transparent_50%)] pointer-events-none" />

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-ayre-200 text-sm font-semibold mb-6">
                            <Users2 size={18} />
                            <span>Sobre Nosotros</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight">
                            Pasión por el <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayre-400 to-ayre-200">
                                desarrollo integral
                            </span>
                        </h1>
                        <p className="text-lg md:text-2xl text-ayre-100/90 leading-relaxed text-pretty">
                            Creemos firmemente en el potencial humano. Nuestra misión es brindar un acompañamiento respetuoso, científico y lleno de amor para potenciar las habilidades de cada individuo.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* ─── Enfoque Pedagógico ────────────────────────────────────────────── */}
            <PedagogicalApproachSection />

            {/* ─── Timeline Animado (Historia) ──────────────────────────────────────── */}
            <TimelineSection />

            {/* ─── Misión y Valores ─────────────────────────────────────────────── */}
            <MisionVisionSection />

            {/* CTA Final */}
            <section className="bg-transparent py-12 md:py-16 border-t border-stone-200">
                <div className="container-ayre text-center max-w-2xl mx-auto">
                    <ScrollReveal preset="zoom">
                        <h2 className="text-3xl font-heading font-bold text-stone-900 mb-6">
                            ¿Listo para ser parte de nuestra historia?
                        </h2>
                        <p className="text-stone-600 mb-8">
                            Da el primer paso hacia tu bienestar o el de los tuyos. Nuestro equipo interdisciplinario está listo para atenderte.
                        </p>
                        <Link
                            href={ROUTES.CONTACTO}
                            className="inline-flex items-center px-8 py-4 bg-ayre-600 text-white rounded-full font-bold shadow-lg hover:bg-ayre-700 hover:shadow-glow hover:-translate-y-1 transition-all group"
                        >
                            Conocer a los Especialistas
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}
