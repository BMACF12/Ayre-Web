"use client";

import { ScrollReveal } from "@/components/animations";
import { Target, Telescope, HeartHandshake, CheckCircle2, Sparkles } from "lucide-react";

const VALORES = [
    {
        title: "Compromiso Real",
        desc: "Cada paciente es único y su avance es nuestra principal recompensa profesional y personal."
    },
    {
        title: "Ética y Excelencia",
        desc: "Nos regimos por protocolos actualizados y prácticas basadas fielmente en evidencia científica."
    },
    {
        title: "Calidez Humana",
        desc: "Construimos espacios seguros y llenos de amor donde el bienestar emocional guía el progreso físico."
    },
    {
        title: "Trabajo en Equipo",
        desc: "Psicólogos, fisioterapeutas y educadores en constante sinergia y comunicación por tu bienestar."
    },
    {
        title: "Innovación",
        desc: "Aplicamos metodologías terapéuticas dinámicas y herramientas de última generación."
    },
    {
        title: "Empatía Profunda",
        desc: "Entendemos, validamos y acompañamos los procesos de cada familia, siempre a su propio ritmo."
    }
];

export function MisionVisionSection() {
    return (
        <section className="section relative block overflow-hidden py-12 md:py-16">
            <div className="container-ayre">
                {/* ─── Misión y Visión (Side by Side) ────────────────────────── */}
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20 lg:mb-32">
                    {/* Tarjeta Misión */}
                    <ScrollReveal preset="slideRight" className="h-full">
                        <div className="bg-white p-8 md:p-12 rounded-3xl border border-stone-100 shadow-soft h-full flex flex-col relative overflow-hidden group">
                            {/* Decoración de fondo */}
                            <div className="absolute -right-8 -top-8 w-32 h-32 bg-ayre-200/40 rounded-full blur-2xl group-hover:bg-ayre-300/40 group-hover:scale-150 transition-all duration-700" />

                            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-ayre-100 mb-8 relative z-10 text-ayre-600">
                                <Target size={32} />
                            </div>

                            <h2 className="text-3xl font-heading font-bold text-stone-900 mb-6 relative z-10 flex items-center gap-3">
                                Nuestra Misión
                            </h2>
                            <p className="text-lg text-stone-600 leading-relaxed font-medium text-pretty relative z-10">
                                "Transformar la vida de las familias brindando terapias y programas de desarrollo integral con los más altos estándares científicos, integrando el talento interdisciplinario, la vocación sincera y un trato profundamente humano y respetuoso cada día."
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Tarjeta Visión */}
                    <ScrollReveal preset="slideLeft" className="h-full">
                        <div className="bg-white p-8 md:p-12 rounded-3xl border border-stone-100 shadow-soft h-full flex flex-col relative overflow-hidden group">
                            {/* Decoración de fondo */}
                            <div className="absolute -right-8 -top-8 w-32 h-32 bg-gold-200/40 rounded-full blur-2xl group-hover:bg-gold-300/40 group-hover:scale-150 transition-all duration-700" />

                            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-gold-100 mb-8 relative z-10 text-gold-600">
                                <Telescope size={32} />
                            </div>

                            <h2 className="text-3xl font-heading font-bold text-stone-900 mb-6 relative z-10 flex items-center gap-3">
                                Nuestra Visión
                            </h2>
                            <p className="text-lg text-stone-600 leading-relaxed font-medium text-pretty relative z-10">
                                "Convertirnos en el centro de desarrollo integral líder a nivel nacional, reconocido no solo por nuestra excelencia e innovación terapéutica, sino por convertirnos en el segundo hogar de miles de familias que buscan crecimiento, comprensión y solidez."
                            </p>
                        </div>
                    </ScrollReveal>
                </div>

                {/* ─── Valores Fundamentales ──────────────────────────────────── */}
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <ScrollReveal preset="fadeUp">
                        <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 text-stone-600 text-sm font-semibold mb-6">
                            <HeartHandshake size={16} className="text-ayre-500" />
                            <span>El Corazón de AYRE</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-stone-900 mb-6">
                            Nuestros Valores
                        </h2>
                        <p className="text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
                            Estos pilares no solo están escritos, son la brújula que guía cada consulta, cada terapia y cada saludo en nuestras instalaciones.
                        </p>
                    </ScrollReveal>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {VALORES.map((valor, index) => (
                        <ScrollReveal
                            key={valor.title}
                            preset="zoom"
                            delay={index * 0.1} // Efecto escalonado
                        >
                            <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group h-full">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-ayre-50 flex items-center justify-center shrink-0 group-hover:bg-ayre-500 group-hover:text-white text-ayre-500 transition-colors">
                                        <CheckCircle2 size={20} />
                                    </div>
                                    <h3 className="text-xl font-heading font-bold text-stone-900">
                                        {valor.title}
                                    </h3>
                                </div>
                                <p className="text-stone-600 leading-relaxed pl-14 text-sm md:text-base">
                                    {valor.desc}
                                </p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default MisionVisionSection;
