import { Metadata } from "next";
import { FadeIn } from "@/components/animations";
import { EquipoClient } from "@/components/sections/equipo/EquipoClient";

export const metadata: Metadata = {
    title: "Nuestro Equipo | Centro AYRE",
    description: "Conoce a nuestro equipo multidisciplinario de psicólogos, fisioterapeutas y psicopedagogos especializados en desarrollo infantil integral.",
};

export default function EquipoPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Equipo ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ayre-950 text-white">
                {/* Textura sutil y gradients */}
                <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none mix-blend-overlay" />
                <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.15),transparent_60%)] pointer-events-none blur-xl" />
                <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.1),transparent_50%)] pointer-events-none blur-xl" />

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-orange-300 text-sm font-semibold mb-6 uppercase tracking-wider">
                            Profesionales con Vocación
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight text-white">
                            Conoce a Tu <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-ayre-300">
                                Familia AYRE
                            </span>
                        </h1>
                        <p className="text-lg md:text-2xl text-ayre-100/90 leading-relaxed text-pretty max-w-2xl mx-auto">
                            No solo tratamos síntomas. Conocemos a personas.
                            Este es el equipo que caminará paso a paso contigo.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* ─── Grid 3D de Profesionales ───────────────────────────────────────── */}
            <EquipoClient />

        </main>
    );
}
