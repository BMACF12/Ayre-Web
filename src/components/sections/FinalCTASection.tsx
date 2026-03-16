"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, Calendar, ArrowRight, Heart, Sparkles } from "lucide-react";
import { FadeIn, ScrollReveal } from "@/components/animations";
import { ROUTES } from "@/lib/constants";

export function FinalCTASection() {
    return (
        <section className="section !pt-0 relative overflow-hidden bg-stone-50">
            {/* Esferas decorativas de fondo */}
            <div className="absolute -left-[10%] bottom-0 w-[500px] h-[500px] bg-ayre-100/40 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute -right-[10%] top-0 w-[500px] h-[500px] bg-gold-100/30 rounded-full blur-[120px] pointer-events-none" />

            <div className="container-ayre relative z-10">
                <div className="max-w-5xl mx-auto">
                    <ScrollReveal>
                        <div className="relative bg-ayre-900 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                            {/* Destellos decorativos internos */}
                            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-ayre-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold-400/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

                            <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
                                {/* Columna de Texto */}
                                <div className="text-left">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-ayre-200 text-sm font-semibold mb-6 backdrop-blur-sm">
                                        <Heart size={16} className="text-ayre-300 fill-ayre-300" />
                                        <span>Estamos aquí para acompañarte</span>
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                                        ¿Listo para dar el siguiente paso hacia el <span className="text-gold-400">bienestar?</span>
                                    </h2>
                                    <p className="text-ayre-100/90 text-lg md:text-xl mb-10 leading-relaxed">
                                        Ya sea para iniciar un proceso académico, terapéutico o simplemente resolver una duda, nuestro equipo de profesionales está listo para escucharte y crecer contigo.
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-5 items-center">
                                        <Link
                                            href={ROUTES.CONTACTO}
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-ayre-900 rounded-full font-heading font-bold text-base hover:bg-ayre-50 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
                                        >
                                            Agendar Consulta
                                            <div className="w-8 h-8 rounded-full bg-ayre-100 flex items-center justify-center text-ayre-600 group-hover:bg-ayre-600 group-hover:text-white transition-colors">
                                                <Calendar size={18} />
                                            </div>
                                        </Link>
                                        <a
                                            href="https://wa.me/your-number"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-full border border-white/30 text-white font-heading font-bold text-base hover:bg-white/10 transition-all duration-300 group"
                                        >
                                            WhatsApp
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                                                <MessageCircle size={18} className="text-ayre-300" />
                                            </div>
                                        </a>
                                    </div>
                                </div>

                                {/* Columna Visual / Card Decorativa */}
                                <FadeIn delay={0.2} className="hidden lg:block">
                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 relative">
                                        <div className="absolute -top-6 -right-6 w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center shadow-lg transform rotate-12">
                                            <Sparkles size={32} className="text-white" />
                                        </div>

                                        <div className="space-y-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-ayre-500 flex items-center justify-center text-white shrink-0">
                                                    <Heart size={24} />
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold">Atención Humana</p>
                                                    <p className="text-ayre-200 text-sm">Empatía en cada sesión</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-white shrink-0">
                                                    <Calendar size={24} />
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold">Horarios Flexibles</p>
                                                    <p className="text-ayre-200 text-sm">Nos adaptamos a tu tiempo</p>
                                                </div>
                                            </div>

                                            <div className="pt-6 border-t border-white/10">
                                                <p className="text-ayre-100 italic text-sm">
                                                    "En AYRE no solo tratamos pacientes, acompañamos historias de vida."
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </FadeIn>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}

export default FinalCTASection;
