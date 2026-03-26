import { Metadata } from "next";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FadeIn, ScrollReveal } from "@/components/animations";
import { MisionVisionSection } from "@/components/sections/MisionVisionSection";
import { PedagogicalApproachSection } from "@/components/sections/PedagogicalApproachSection";
import { Users2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Nosotros | Especialistas en Psicología y Desarrollo en Quito",
    description: "Conoce al equipo del Centro AYRE en Quito. Nuestra misión es brindar un acompañamiento respetuoso y científico en estimulación temprana y psicología para tu familia.",
    openGraph: {
        title: "Sobre Centro AYRE | Nuestro Equipo en Quito",
        description: "Historia, enfoque pedagógico y el equipo de especialistas detrás del Centro AYRE dedicados al desarrollo infantil.",
        url: "/nosotros",
    }
};

export default function NosotrosPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Nosotros ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-12 lg:pt-40 lg:pb-16 overflow-hidden bg-ayre-950 text-white">
                {/* Fondo limpio y profundo sin destellos que distraigan */}

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-ayre-200 text-sm font-semibold mb-6">
                            <Users2 size={18} aria-hidden="true" />
                            <span>Sobre Nosotros</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight text-white">
                            Conoce a tu <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f9973e] to-[#bca688] pr-[0.3em]">
                                Familia
                            </span>
                            <span className="text-[#95d5f4]">
                                AYRE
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

            {/* CTA Final Mejorado visualmente */}
            <section className="py-16 md:py-24 relative overflow-hidden">
                <div className="container-ayre relative z-10">
                    <ScrollReveal preset="fadeUp">
                        <div className="bg-ayre-900 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                            {/* Eliminamos los elementos decorativos internos que causaban cambios de tono */}

                            <div className="max-w-2xl relative z-10">
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                                    ¿Listo para ser parte de <span className="text-ayre-300">nuestra historia?</span>
                                </h2>
                                <p className="text-ayre-100/90 text-lg md:text-xl leading-relaxed mb-0">
                                    Da el primer paso hacia tu bienestar o el de los tuyos. Nuestro equipo interdisciplinario está listo para recibirte con los brazos abiertos.
                                </p>
                            </div>

                            <div className="relative z-10 shrink-0">
                                <Link
                                    href={ROUTES.EQUIPO}
                                    className="inline-flex items-center gap-3 px-8 py-5 bg-white text-ayre-900 rounded-full font-bold shadow-xl hover:bg-ayre-50 hover:shadow-glow-light hover:-translate-y-1 transition-all duration-300 group text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ayre-900"
                                >
                                    Conocer a los Especialistas
                                    <div className="w-8 h-8 rounded-full bg-ayre-100 flex items-center justify-center text-ayre-600 group-hover:bg-ayre-600 group-hover:text-white transition-colors">
                                        <ArrowRight size={18} className="transform group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                                    </div>
                                </Link>
                            </div>

                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}
