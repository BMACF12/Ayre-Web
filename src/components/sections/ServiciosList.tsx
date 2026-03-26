"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Brain, HeartPulse, Baby, BookOpen, Waves } from "lucide-react";
import { FadeIn } from "@/components/animations";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Servicio } from "@/lib/types";

// Mapeo dinámico de iconos
const ICON_MAP: Record<string, any> = {
    Brain,
    HeartPulse,
    Baby,
    BookOpen,
    Waves
};

interface ServiciosListProps {
    initialServices: Servicio[];
}

export function ServiciosList({ initialServices }: ServiciosListProps) {
    const [activeCategory, setActiveCategory] = useState<string>("Todos");

    // Extraer categorías únicas de forma dinámica
    const categories = ["Todos", ...Array.from(new Set(initialServices.map(s => s.category)))];

    // Filtrar servicios
    const filteredServices = activeCategory === "Todos"
        ? initialServices
        : initialServices.filter(s => s.category === activeCategory);

    return (
        <section className="section bg-white relative">
            {/* Decors sutiles */}
            <div className="absolute left-0 top-0 w-full h-[500px] bg-gradient-to-b from-ayre-50/50 to-transparent pointer-events-none" />

            <div className="container-ayre relative z-10">
                {/* Header // Título */}
                <FadeIn className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-stone-900 mb-6">
                        Catálogo de <span className="text-ayre-600">Terapias y Programas</span>
                    </h2>
                    <p className="text-stone-600 text-lg md:text-xl leading-relaxed">
                        Encuentra el acompañamiento ideal para cada etapa de la vida. Nuestro equipo interdisciplinario está diseñado para brindar respuestas específicas a necesidades reales.
                    </p>
                </FadeIn>

                {/* Filtros */}
                <FadeIn delay={0.1} className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={activeCategory === category}
                            className={cn(
                                "px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500",
                                activeCategory === category
                                    ? "bg-ayre-500 text-white shadow-md shadow-ayre-500/20"
                                    : "bg-white text-stone-600 border border-stone-200 hover:border-ayre-300 hover:text-ayre-600 shadow-sm"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </FadeIn>

                {/* Grid de Servicios con Animación */}
                <motion.div
                    layout
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredServices.map((service) => {
                            const IconComponent = ICON_MAP[service.iconName] || Sparkles;

                            return (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    key={service.id}
                                    className="card card-hover flex flex-col p-8 group relative z-10 bg-white shadow-soft"
                                >
                                    {/* Categoría Badge */}
                                    <div className="mb-6 flex justify-between items-start">
                                        <div className={cn(
                                            "w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border transition-transform duration-300 group-hover:scale-110",
                                            service.bgClass,
                                            service.colorClass
                                        )}>
                                            <IconComponent size={32} />
                                        </div>
                                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-500">
                                            {service.category}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-heading font-bold text-stone-900 mb-3 group-hover:text-ayre-600 transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="text-stone-600 leading-relaxed mb-8 flex-grow">
                                        {service.shortDescription}
                                    </p>

                                    {/* Audiencia recomendada */}
                                    {service.recommendedFor && service.recommendedFor.length > 0 && (
                                        <div className="mb-8 flex flex-wrap gap-2">
                                            {service.recommendedFor.slice(0, 2).map((target, idx) => (
                                                <span key={idx} className="text-xs font-medium text-stone-400 bg-stone-50 border border-stone-100 px-2 py-1 rounded flex items-center gap-1">
                                                    {target}
                                                </span>
                                            ))}
                                            {service.recommendedFor.length > 2 && (
                                                <span className="text-xs font-medium text-stone-400 bg-stone-50 border border-stone-100 px-2 py-1 rounded">
                                                    +{service.recommendedFor.length - 2}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    <div className="mt-auto">
                                        {/* TODO: Modificar la ruta cuando existan las paginas individuales, por ahora dirige a /contacto  como dice el requerimiento  o /servicios/[slug] */}
                                        <Link
                                            href={`${ROUTES.SERVICIOS}/${service.slug}`}
                                            aria-label={`Ver detalles del servicio: ${service.title}`}
                                            className="inline-flex w-full items-center justify-center px-6 py-3 border border-stone-200 text-stone-700 bg-white rounded-full font-semibold hover:bg-ayre-50 hover:text-ayre-600 hover:border-ayre-200 transition-all duration-300 group/link shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500"
                                        >
                                            Ver Detalles
                                            <ArrowRight size={18} className="ml-2 transition-transform group-hover/link:translate-x-1 opacity-70" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
