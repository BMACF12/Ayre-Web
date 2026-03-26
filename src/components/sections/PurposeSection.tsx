"use client";

import { Target, Heart, CheckCircle2 } from "lucide-react";
import { ScrollReveal, FadeIn } from "@/components/animations";
import { SITE_CONFIG } from "@/lib/constants";

export function PurposeSection() {
    return (
        <section className="section relative overflow-hidden">
            {/* Elemento Decorativo de fondo */}
            <div className="absolute -left-[10%] top-[40%] w-96 h-96 bg-ayre-200/40 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

            <div className="container-ayre relative z-10">
                <ScrollReveal>
                    <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
                        <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 text-stone-600 text-sm font-semibold mb-4">
                            <Heart size={16} className="text-ayre-500" aria-hidden="true" />
                            <span>Nuestra Esencia</span>
                        </div>
                        <h2 className="text-display-sm md:text-display-md font-heading font-bold text-stone-900 mb-4">
                            Un espacio creado para el <span className="text-gradient-ayre">desarrollo genuino</span>
                        </h2>
                        <p className="text-stone-600 text-lg">
                            Nacimos de la profunda convicción de que cada individuo tiene un potencial único esperando ser descubierto y potenciado en un entorno de calidez y profesionalismo.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                    {/* Tarjeta: Nuestro Propósito */}
                    <FadeIn delay={0.1} className="h-full">
                        <div className="card h-full p-8 md:p-10 bg-gradient-to-br from-stone-50 to-white hover:border-ayre-200 transition-colors group relative overflow-hidden">
                            {/* Glow efecto sutil */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-ayre-100 rounded-bl-[100px] -z-0 opacity-50 group-hover:bg-ayre-200 transition-colors" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-stone-100 flex items-center justify-center mb-6 text-ayre-600 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                                    <Target size={28} aria-hidden="true" />
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-stone-900 mb-4">
                                    Nuestro Propósito
                                </h3>
                                <p className="text-stone-600 leading-relaxed mb-6">
                                    {SITE_CONFIG.description}
                                </p>
                                <ul className="space-y-3">
                                    {[
                                        "Entorno empático y comprensivo",
                                        "Acompañamiento personalizado",
                                        "Fomento del bienestar físico y mental"
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3 text-stone-700 font-medium">
                                            <CheckCircle2 size={20} className="text-ayre-500 shrink-0 mt-0.5" aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Tarjeta: Nuestra Misión & Frase Corta */}
                    <div className="space-y-10 h-full flex flex-col justify-between">
                        <FadeIn delay={0.2}>
                            <div className="space-y-6">
                                <h3 className="text-2xl font-heading font-bold text-stone-900">
                                    Nuestra Misión
                                </h3>
                                <div className="divider-ayre" />
                                <p className="text-stone-600 text-lg leading-relaxed">
                                    Brindar servicios integrales de psicología, fisioterapia, estimulación y clases dirigidas, superando las expectativas mediante un equipo de profesionales comprometidos, empáticos y altamente capacitados.
                                </p>
                                <p className="text-stone-600 text-lg leading-relaxed">
                                    Buscamos transformar vidas ofreciendo herramientas para que nuestros pacientes logren su independencia y bienestar absoluto en cada etapa de su desarrollo.
                                </p>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.3}>
                            <div className="bg-ayre-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl">
                                <div className="absolute -top-12 -right-12 w-40 h-40 bg-ayre-800 rounded-full blur-[40px]" />
                                <div className="relative z-10">
                                    <h4 className="font-heading font-bold text-xl text-ayre-100 mb-2">La Filosofía AYRE</h4>
                                    <blockquote className="text-2xl md:text-3xl font-heading font-medium text-white italic leading-tight mb-2">
                                        "Pedir ayuda no es rendirse, es negarse a rendirse"
                                    </blockquote>
                                    <p className="text-ayre-300 text-sm font-semibold flex items-center gap-2">
                                        <Heart size={14} className="fill-ayre-400 text-ayre-400" aria-hidden="true" /> Transformamos vidas
                                    </p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default PurposeSection;
