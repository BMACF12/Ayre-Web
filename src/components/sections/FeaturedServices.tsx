"use client";

import Link from "next/link";
import { Brain, HeartPulse, Baby, BookOpen, Waves, ArrowRight, Sparkles } from "lucide-react";
import { StaggerChildren, StaggerItem, FadeIn } from "@/components/animations";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { SERVICES } from "@/lib/data/servicios";

// Mapeo dinámico de nombres de iconos a componentes reales de Lucide
const ICON_MAP: Record<string, any> = {
    Brain,
    HeartPulse,
    Baby,
    BookOpen,
    Waves
};

export function FeaturedServices() {
    return (
        <section className="section relative overflow-hidden" id="servicios">
            {/* Decors alineados al degradado verde base */}
            <div className="absolute -right-[10%] top-[20%] w-96 h-96 bg-ayre-200/40 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

            <div className="container-ayre relative z-10">
                <FadeIn>
                    <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
                        <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-white border border-stone-200 shadow-sm text-stone-600 text-sm font-semibold mb-4">
                            <Sparkles size={16} className="text-gold-500" />
                            <span>Servicios Destacados</span>
                        </div>
                        <h2 className="text-display-sm md:text-display-md font-heading font-bold text-stone-900 mb-6">
                            Tu desarrollo integral es nuestra prioridad
                        </h2>
                        <p className="text-stone-600 text-lg md:text-xl leading-relaxed">
                            Porque sabemos que la salud no espera, este es el momento perfecto para comenzar tu proceso, retomar tus terapias o iniciar un acompañamiento profesional.
                        </p>
                    </div>
                </FadeIn>

                <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
                    {SERVICES.map((service) => {
                        const IconComponent = ICON_MAP[service.iconName] || Sparkles;
                        return (
                            <StaggerItem key={service.id} className="h-full">
                                <div className="card card-hover h-full flex flex-col p-8 group relative z-10 bg-white">
                                    {/* Badge de Promo si existe */}
                                    {service.badge && (
                                        <div className="absolute top-4 right-4 z-20">
                                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gold-50 text-gold-600 border border-gold-200 shadow-sm">
                                                {service.badge}
                                            </span>
                                        </div>
                                    )}

                                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 relative z-10", service.bgClass, service.colorClass)}>
                                        <IconComponent size={32} />
                                    </div>

                                    <h3 className="text-2xl font-heading font-bold text-stone-900 mb-3 group-hover:text-ayre-600 transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="text-stone-600 leading-relaxed mb-8 flex-grow">
                                        {service.shortDescription}
                                    </p>

                                    <div className="mt-auto">
                                        <Link
                                            href={ROUTES.SERVICIOS}
                                            aria-label={`Conocer más sobre ${service.title}`}
                                            className="inline-flex items-center text-sm font-bold text-stone-500 hover:text-ayre-600 transition-colors group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 focus-visible:ring-offset-2 rounded-sm px-1 -ml-1"
                                        >
                                            Conocer más
                                            <ArrowRight size={16} className="ml-1 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </div>
                            </StaggerItem>
                        );
                    })}

                    {/* Promo Especial Extra Card (opcional) para rellenar la grilla de 6 o llamar a la acción */}
                    <StaggerItem className="h-full">
                        <div className="card h-full flex flex-col p-8 bg-gradient-to-br from-stone-100 to-white hover:border-ayre-200 transition-colors relative overflow-hidden group">
                            {/* Decoraciones sutiles de fondo */}
                            <div className="absolute -right-8 -top-8 w-32 h-32 bg-ayre-100/50 rounded-full blur-2xl group-hover:bg-ayre-200/50 transition-colors" />
                            <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-gold-100/50 rounded-full blur-2xl group-hover:bg-gold-200/50 transition-colors" />

                            <div className="relative z-10 flex flex-col h-full items-center justify-center text-center">
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm border border-stone-100 text-ayre-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                    <Sparkles size={32} />
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-stone-900 mb-4 group-hover:text-ayre-600 transition-colors">
                                    ¡Y mucho más!
                                </h3>
                                <p className="text-stone-600 leading-relaxed mb-8">
                                    En AYRE estamos aquí para acompañarte, para guiarte y para crecer contigo. Contamos con una amplia gama de opciones para cada etapa.
                                </p>
                                <Link
                                    href={ROUTES.CONTACTO}
                                    className="inline-flex items-center justify-center w-full px-6 py-3 bg-white border border-stone-200 text-stone-700 rounded-full font-semibold hover:border-ayre-300 hover:text-ayre-600 hover:bg-ayre-50 transition-all duration-300 mt-auto shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 focus-visible:ring-offset-2"
                                >
                                    Escríbenos hoy
                                </Link>
                            </div>
                        </div>
                    </StaggerItem>
                </StaggerChildren>
            </div>
        </section >
    );
}

export default FeaturedServices;
