"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, Calendar, ArrowRight, Heart, Sparkles } from "lucide-react";
import { FadeIn, ScrollReveal } from "@/components/animations";
import { ROUTES } from "@/lib/constants";

export function FinalCTASection() {
    return (
        <section className="section !pt-0 relative overflow-hidden bg-stone-50">
            {/* Fondo limpio y uniforme para evitar cambios de tono con las secciones superiores */}

            <div className="container-ayre relative z-10">
                <div className="max-w-5xl mx-auto">
                    <ScrollReveal>
                        <div className="relative bg-ayre-900 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
                            {/* Eliminamos los orbs internos que causaban la diferencia de tono */}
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
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-white text-ayre-900 rounded-full font-heading font-bold text-base hover:bg-ayre-50 hover:-translate-y-1 transition-all duration-300 shadow-xl group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ayre-900"
                                        >
                                            Agendar Consulta
                                            <div className="w-8 h-8 rounded-full bg-ayre-100 flex items-center justify-center text-ayre-600 group-hover:bg-ayre-600 group-hover:text-white transition-colors">
                                                <Calendar size={18} aria-hidden="true" />
                                            </div>
                                        </Link>
                                        <a
                                            href="https://wa.me/593999999999"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-3 px-8 py-5 rounded-full border border-white/30 text-white font-heading font-bold text-base hover:bg-white/10 transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ayre-900"
                                        >
                                            WhatsApp
                                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                                                <MessageCircle size={18} className="text-ayre-300" aria-hidden="true" />
                                            </div>
                                        </a>
                                    </div>
                                </div>

                                {/* Columna Visual / Card Decorativa */}
                                <FadeIn delay={0.2} className="hidden lg:block h-full">
                                    <div className="relative h-full flex flex-col justify-center">
                                        <div className="absolute -top-10 -right-4 w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-12 z-20 animate-float">
                                            <Sparkles size={32} className="text-white" />
                                        </div>

                                        <div className="relative z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 space-y-8">
                                            <div className="flex items-center gap-5 group/item">
                                                <div className="w-14 h-14 rounded-2xl bg-ayre-500/20 border border-ayre-400/20 flex items-center justify-center text-ayre-200 shrink-0 transition-all duration-300 group-hover/item:bg-ayre-500/30 group-hover/item:scale-110">
                                                    <Heart size={28} className="fill-ayre-400/20" />
                                                </div>
                                                <div>
                                                    <p className="text-white font-heading font-bold text-lg">Atención Humana</p>
                                                    <p className="text-ayre-200/70 text-sm">Empatía en cada sesión realizada</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-5 group/item">
                                                <div className="w-14 h-14 rounded-2xl bg-gold-500/20 border border-gold-400/20 flex items-center justify-center text-gold-300 shrink-0 transition-all duration-300 group-hover/item:bg-gold-500/30 group-hover/item:scale-110">
                                                    <Calendar size={28} />
                                                </div>
                                                <div>
                                                    <p className="text-white font-heading font-bold text-lg">Horarios Flexibles</p>
                                                    <p className="text-ayre-200/70 text-sm">Nos adaptamos a tu ritmo y tiempo</p>
                                                </div>
                                            </div>

                                            <div className="pt-6 border-t border-white/5">
                                                <p className="text-ayre-100/60 italic text-sm leading-relaxed">
                                                    "En AYRE no solo tratamos pacientes, acompañamos historias de vida con ciencia y amor."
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
