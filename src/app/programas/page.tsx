import { Metadata } from "next";
import { ProgramasClient } from "@/components/sections/programas/ProgramasClient";
import { FadeIn, ScrollReveal } from "@/components/animations";

export const metadata: Metadata = {
    title: "Programas y Talleres | Centro AYRE",
    description: "Descubre nuestra oferta de programas integrales, talleres y ciclos terapéuticos grupales diseñados para potenciar el desarrollo y bienestar en todas las edades.",
};

export default function ProgramasPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Programas ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ayre-950 text-white">
                <div className="absolute right-0 bottom-0 w-full h-[500px] bg-[radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.15),transparent_60%)] pointer-events-none" />
                <div className="absolute left-0 top-0 w-full h-[500px] bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.1),transparent_50%)] pointer-events-none" />

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-ayre-200 text-sm font-semibold mb-6">
                            <span>Nuestro Calendario Grupal</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight">
                            Programas <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayre-400 to-ayre-200">
                                Integrales
                            </span>
                        </h1>
                        <p className="text-lg md:text-2xl text-ayre-100/90 leading-relaxed text-pretty">
                            Encuentra el ciclo formativo ideal. Combinamos teoría, práctica y el respaldo de nuestros especialistas para guiar tu proceso en comunidad.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* ─── Contenido Principal (Client Component interactivo) ─────────────────── */}
            <ProgramasClient />

        </main>
    );
}
