"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarDays, Flag, Star, Heart, TrendingUp } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { cn } from "@/lib/utils";

const TIMELINE_EVENTS = [
    {
        year: "2018",
        title: "El Sueño Comienza",
        description: "Centro AYRE nace de la visión compartida de un grupo de profesionales apasionados por el desarrollo infantil, abriendo nuestras primeras puertas en un pequeño consultorio con apenas dos especialistas.",
        icon: Flag,
        colorClass: "text-ayre-600",
        bgClass: "bg-ayre-100 border-ayre-200",
        imageUrl: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=800&auto=format&fit=crop"
    },
    {
        year: "2020",
        title: "Crecimiento y Resiliencia",
        description: "A pesar de los desafíos globales, ampliamos nuestro equipo integrando áreas de fisioterapia y nutrición para brindar un enfoque verdaderamente holístico a las familias que confían en nosotros.",
        icon: TrendingUp,
        colorClass: "text-gold-600",
        bgClass: "bg-gold-100 border-gold-200",
        imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop"
    },
    {
        year: "2022",
        title: "Nuevas Instalaciones",
        description: "El crecimiento de nuestra comunidad nos impulsó a mudarnos a nuestras actuales instalaciones, dotadas de áreas especializadas como la piscina de hidroterapia y salas sensoriales de primer nivel.",
        icon: Star,
        colorClass: "text-ayre-600",
        bgClass: "bg-ayre-100 border-ayre-200",
        imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop"
    },
    {
        year: "2024",
        title: "Consolidación Integral",
        description: "Hoy somos una familia de más de 400 pacientes regulares. Hemos expandido nuestros programas incluyendo clases dirigidas y acompañamiento escolar, manteniéndonos fieles a nuestro enfoque humano.",
        icon: Heart,
        colorClass: "text-gold-600",
        bgClass: "bg-gold-100 border-gold-200",
        imageUrl: "https://images.unsplash.com/photo-1587652990400-30b0fb0010ca?q=80&w=800&auto=format&fit=crop"
    },
];

export function TimelineSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Animación de la línea central basada en el scroll
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section className="section overflow-hidden relative py-12 md:py-16">
            {/* Decoraciones de fondo */}
            <div className="absolute left-[-10%] top-[20%] w-96 h-96 bg-ayre-200/30 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute right-[-10%] bottom-[10%] w-96 h-96 bg-gold-200/30 rounded-full blur-[100px] pointer-events-none" />

            <div className="container-ayre relative z-10" ref={containerRef}>
                <ScrollReveal className="text-center max-w-3xl mx-auto mb-20 lg:mb-32">
                    <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-white border border-stone-200 shadow-sm text-stone-600 text-sm font-semibold mb-4">
                        <CalendarDays size={16} className="text-ayre-500" />
                        <span>Nuestra Historia</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-5xl font-heading font-bold text-stone-900 mb-6">
                        El camino que hemos <br className="hidden md:block" />
                        recorrido <span className="text-ayre-600">junto a ti</span>
                    </h2>
                    <p className="text-stone-600 text-lg md:text-xl leading-relaxed">
                        Cada año representa historias de superación, sonrisas recuperadas y metas alcanzadas. Este es el viaje de crecimiento de nuestro centro.
                    </p>
                </ScrollReveal>

                {/* Contenedor del Timeline */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Línea central animada (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-stone-200 -translate-x-1/2 rounded-full overflow-hidden">
                        <motion.div
                            className="absolute top-0 w-full bg-gradient-to-b from-ayre-400 to-gold-400 origin-top"
                            style={{ scaleY, height: "100%" }}
                        />
                    </div>

                    {/* Línea lateral (Móvil) */}
                    <div className="md:hidden absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-ayre-400 to-gold-400 rounded-full" />

                    <div className="space-y-12 md:space-y-24 relative z-10 w-full">
                        {TIMELINE_EVENTS.map((event, index) => {
                            // Alternar lados en desktop: par = tarjeta izquierda, impar = tarjeta derecha
                            const isEven = index % 2 === 0;

                            return (
                                <div
                                    key={event.year}
                                    className="flex flex-col md:flex-row items-center relative pl-16 md:pl-0 group"
                                >

                                    {/* Contenido (Tarjeta) */}
                                    <div className={cn(
                                        "w-full md:w-[42.5%] relative z-10 transition-transform duration-500",
                                        isEven ? "md:order-1 md:pr-12 md:text-right" : "md:order-3 md:pl-12 md:text-left"
                                    )}>
                                        <ScrollReveal
                                            preset={isEven ? "slideLeft" : "slideRight"}
                                            amount={0.3}
                                            className="h-full"
                                        >
                                            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-soft border border-stone-100 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1 h-full block relative z-20">
                                                <div className={cn(
                                                    "inline-flex items-center justify-center px-4 py-1.5 rounded-full text-sm font-bold bg-stone-100 text-stone-600 mb-4 transition-colors",
                                                    isEven ? "group-hover:bg-gold-100 group-hover:text-gold-700" : "group-hover:bg-ayre-100 group-hover:text-ayre-700"
                                                )}>
                                                    Año {event.year}
                                                </div>
                                                <h3 className="text-2xl font-heading font-bold text-stone-900 mb-3 group-hover:text-ayre-600 transition-colors">
                                                    {event.title}
                                                </h3>
                                                <p className="text-stone-600 leading-relaxed text-base md:text-lg">
                                                    {event.description}
                                                </p>
                                            </div>
                                        </ScrollReveal>

                                        {/* Línea conectora horizontal (Solo Desktop) */}
                                        <div className={cn(
                                            "hidden md:block absolute top-1/2 -translate-y-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-stone-200 to-transparent z-0",
                                            isEven ? "right-0" : "left-0"
                                        )} />
                                    </div>

                                    {/* Icono central / Marcador */}
                                    <div className="absolute md:relative left-0 md:left-auto md:w-[15%] flex justify-center flex-shrink-0 z-20 md:order-2 top-0 md:top-auto pt-1 md:pt-0">
                                        <ScrollReveal preset="zoom">
                                            <div className={cn(
                                                "w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center border-4 border-white shadow-lg transition-transform duration-500 group-hover:scale-125",
                                                event.bgClass,
                                                event.colorClass
                                            )}>
                                                <event.icon className="w-6 h-6 md:w-8 md:h-8" />
                                            </div>
                                        </ScrollReveal>
                                    </div>

                                    {/* Imagen lateral animada en el espacio opuesto */}
                                    <div className={cn(
                                        "hidden md:flex w-[42.5%] relative z-10 items-center",
                                        isEven ? "md:order-3 md:pl-12 justify-start" : "md:order-1 md:pr-12 justify-end"
                                    )}>
                                        {event.imageUrl && (
                                            <div className="relative w-[320px] lg:w-[400px] aspect-[4/3] rounded-3xl overflow-hidden shadow-soft transition-all duration-700 opacity-0 -translate-x-4 md:translate-x-0 group-hover:opacity-100 group-hover:shadow-2xl scale-90 group-hover:scale-100">
                                                <Image
                                                    src={event.imageUrl}
                                                    alt={event.title}
                                                    fill
                                                    className="object-cover transition-transform duration-1000 scale-110 group-hover:scale-100"
                                                />
                                                <div className="absolute inset-0 bg-ayre-900/10 group-hover:bg-transparent transition-colors duration-500" />
                                            </div>
                                        )}
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
