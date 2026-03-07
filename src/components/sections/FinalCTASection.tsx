"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, Calendar, ArrowRight, Heart, Sparkles } from "lucide-react";
import { FadeIn, ScrollReveal } from "@/components/animations";
import { ROUTES } from "@/lib/constants";

export function FinalCTASection() {
    return (
        <section className="section !pt-0 relative overflow-hidden">
            {/* Esferas decorativas de fondo para coherencia visual con el resto de la página */}
            <div className="absolute -left-[10%] bottom-0 w-[500px] h-[500px] bg-ayre-100/40 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
            <div className="absolute -right-[10%] top-0 w-[500px] h-[500px] bg-gold-100/30 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

            <div className="container-ayre relative z-10">
                <div className="max-w-5xl mx-auto">
                    <ScrollReveal>
                        <div className="relative bg-ayre-900 rounded-[3rem] overflow-hidden shadow-2xl">
                            {/* Patrón de fondo sutil dentro del CTA */}
                            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.4),transparent_50%)]" />
                            <div className="absolute top-0 right-0 w-64 h-64 bg-ayre-500 rounded-full blur-[80px] -mr-32 -mt-32 opacity-20" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500 rounded-full blur-[80px] -ml-32 -mb-32 opacity-10" />

                            <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
                                {/* Columna de Texto */}
                                <div className="text-left">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ayre-800/50 border border-ayre-700 text-ayre-200 text-sm font-semibold mb-6 backdrop-blur-sm">
                                        <Heart size={16} className="text-ayre-400 fill-ayre-400" />
                                        <span>Estamos aquí para acompañarte</span>
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                                        ¿Listo para dar el siguiente paso hacia el <span className="text-gold-400">bienestar?</span>
                                    </h2>
                                    <p className="text-ayre-100 text-lg md:text-xl mb-10 leading-relaxed opacity-90">
                                        Ya sea para iniciar un proceso académico, terapéutico o simplemente resolver una duda, nuestro equipo de profesionales está listo para escucharte y crecer contigo.
                                    </p>

                                    <div className="flex flex-col sm:flex-row gap-5 items-center">
                                        <Link
                                            href={ROUTES.CONTACTO}
                                            className="inline-flex items-center justify-center px-10 py-4 bg-white text-ayre-900 rounded-full font-heading font-bold text-base hover:bg-gold-400 hover:text-white transition-all duration-300 shadow-xl hover:shadow-gold-500/20 hover:-translate-y-1 group"
                                        >
                                            Agendar Consulta
                                            <Calendar size={35} className="ml-3 opacity-70 group-hover:scale-110 transition-transform" />
                                        </Link>
                                        <a
                                            href="https://wa.me/your-number"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center px-10 py-4 rounded-full border border-white/30 text-white font-heading font-bold text-base hover:bg-white/10 transition-all duration-300 group"
                                        >
                                            Escríbenos por WhatsApp
                                            <MessageCircle size={35} className="ml-3 text-ayre-400 group-hover:scale-110 transition-transform" />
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
