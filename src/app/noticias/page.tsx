import { Metadata } from "next";
import { FadeIn, ScrollReveal } from "@/components/animations";
import { NoticiasClient } from "@/components/sections/noticias/NoticiasClient";

export const metadata: Metadata = {
    title: "Noticias y Blog de Neurodesarrollo y Bienestar | Centro AYRE",
    description: "Artículos, guías y consejos redactados por nuestros especialistas en psicología infantil, fisioterapia integral, y crianza respetuosa.",
};

export default function NoticiasPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Blog ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ayre-950 text-white">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ayre-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-400/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-ayre-200 text-sm font-semibold mb-6 uppercase tracking-wider">
                            Blog Oficial
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight text-balance">
                            Respuestas con <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-ayre-400">
                                Ciencia y Empatía
                            </span>
                        </h1>
                        <p className="text-lg md:text-2xl text-ayre-100/90 leading-relaxed text-balance">
                            Nuestra biblioteca de conocimiento diseñada para empoderar familias, despejar dudas técnicas y acompañarte emocionalmente en cada etapa del desarrollo de los tuyos.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* ─── Contenido Principal ─────────────────── */}
            <NoticiasClient />

        </main>
    );
}
