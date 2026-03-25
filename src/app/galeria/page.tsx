import { Metadata } from "next";
import { FadeIn } from "@/components/animations";
import { GaleriaClient } from "@/components/sections/galeria/GaleriaClient";

export const metadata: Metadata = {
    title: "Nuestras Instalaciones | Centro AYRE Quito",
    description: "Conoce los espacios del Centro AYRE en Quito: gimnasio terapéutico, salas de psicología e hidroterapia diseñados para el bienestar infantil y familiar seguro.",
    openGraph: {
        title: "Galería de Instalaciones y Terapias | Centro AYRE",
        description: "Recorre visualmente nuestras clínicas modernas y los espacios donde niños, adolescentes y adultos de Quito reciben sus terapias.",
        url: "/galeria",
    }
};

export default function GaleriaPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Galería ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ayre-950 text-white">
                {/* Fondo limpio y uniforme sin cambios de tono */}

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-orange-200 text-sm font-semibold mb-6">
                            <span>Nuestro Espacio en Imágenes</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight text-white">
                            Una mirada al <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayre-400 to-orange-300">
                                Corazon de AYRE
                            </span>
                        </h1>
                        <p className="text-lg md:text-2xl text-ayre-100/90 leading-relaxed text-balance">
                            Te invitamos a recorrer visualmente nuestras instalaciones modernas y los momentos terapéuticos reales que vivimos a diario.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* ─── Contenido Principal (Client Component interactivo) ─────────────────── */}
            <GaleriaClient />

        </main>
    );
}
