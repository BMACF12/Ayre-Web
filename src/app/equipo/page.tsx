import { Metadata } from "next";
import { FadeIn } from "@/components/animations";
import { EquipoClient } from "@/components/sections/equipo/EquipoClient";

export const metadata: Metadata = {
    title: "Nuestro Equipo | Expertos en Desarrollo Infantil en Quito",
    description: "Conoce a los profesionales de Centro AYRE. Contamos con psicólogos, fisioterapeutas y educadores especialistas en Quito, comprometidos con el bienestar de tu familia.",
    openGraph: {
        title: "Profesionales de Salud y Desarrollo Infantil | Centro AYRE Quito",
        description: "Nuestro equipo multidisciplinario combina experiencia científica y calidad humana para ofrecer la mejor terapia psicológica y física infantil.",
        url: "/equipo",
    }
};

export default function EquipoPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Equipo ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ayre-950 text-white">
                {/* Fondo limpio y uniforme sin cambios de tono */}
                <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none mix-blend-overlay" />

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-orange-200 text-sm font-semibold mb-6">
                            Profesionales con Vocación
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight text-white">
                            Conoce a tu <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-ayre-300">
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
