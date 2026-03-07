"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar, Clock, MapPin, Users, ChevronDown,
    CheckCircle2, Tag, BookOpen, GraduationCap,
    ArrowRight, Activity, FilterX, AlertCircle
} from "lucide-react";
import { getAllProgramas } from "@/lib/data/programas";
import { FadeIn, ScrollReveal, StaggerChildren, StaggerItem } from "@/components/animations";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export function ProgramasClient() {
    const programas = useMemo(() => getAllProgramas(), []);

    // Extraer filtros únicos
    const areas = useMemo(() => ["Todas", ...Array.from(new Set(programas.map(p => p.area)))], [programas]);
    const ages = useMemo(() => ["Todos", "Niños", "Adolescentes", "Adultos"], []);

    const [selectedArea, setSelectedArea] = useState<string>("Todas");
    const [selectedAge, setSelectedAge] = useState<string>("Todos");
    const [expandedId, setExpandedId] = useState<string | null>(null);

    // Filtrar programas
    const filteredProgramas = useMemo(() => {
        return programas.filter((programa) => {
            const matchArea = selectedArea === "Todas" || programa.area === selectedArea;
            // Para "Todos" o si el programa está marcado como "Todos" las edades aplican
            const matchAge = selectedAge === "Todos" || programa.ageGroup === selectedAge || programa.ageGroup === "Todos";
            return matchArea && matchAge;
        });
    }, [programas, selectedArea, selectedAge]);

    const toggleAccordion = (id: string) => {
        setExpandedId(prev => (prev === id ? null : id));
    };

    return (
        <section className="py-16 md:py-24 relative bg-stone-50 min-h-screen">
            <div className="container-ayre relative z-10">

                {/* ─── Encabezado y Filtros ────────────────────────────────────────────── */}
                <ScrollReveal>
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-stone-900 mb-6">
                                Explora nuestros <br /> <span className="text-ayre-600">Ciclos y Talleres</span>
                            </h2>
                            <p className="text-stone-600 text-lg leading-relaxed">
                                Encuentra el espacio ideal para fomentar el desarrollo, el bienestar y el aprendizaje grupal. Cada programa está diseñado y facilitado por nuestro equipo de especialistas.
                            </p>
                        </div>

                        {/* Controles de Filtro */}
                        <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
                            {/* Filtro por Área */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-stone-500 uppercase tracking-wider">Categoría</label>
                                <div className="relative">
                                    <select
                                        value={selectedArea}
                                        onChange={(e) => {
                                            setSelectedArea(e.target.value);
                                            setExpandedId(null); // Resetear acordeón al filtrar
                                        }}
                                        className="appearance-none w-full sm:w-48 bg-white border border-stone-200 text-stone-700 py-3 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-ayre-500 shadow-sm cursor-pointer hover:border-ayre-300 transition-colors"
                                    >
                                        {areas.map(area => (
                                            <option key={area} value={area}>{area}</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                                </div>
                            </div>

                            {/* Filtro por Edad */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-semibold text-stone-500 uppercase tracking-wider">Edad</label>
                                <div className="relative">
                                    <select
                                        value={selectedAge}
                                        onChange={(e) => {
                                            setSelectedAge(e.target.value);
                                            setExpandedId(null);
                                        }}
                                        className="appearance-none w-full sm:w-40 bg-white border border-stone-200 text-stone-700 py-3 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-ayre-500 shadow-sm cursor-pointer hover:border-ayre-300 transition-colors"
                                    >
                                        {ages.map(age => (
                                            <option key={age} value={age}>{age}</option>
                                        ))}
                                    </select>
                                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* ─── Listado de Programas (Acordeón) ─────────────────────────────────── */}
                <div className="space-y-4 max-w-4xl mx-auto">
                    <AnimatePresence mode="popLayout">
                        {filteredProgramas.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-white/50 backdrop-blur-sm border border-stone-200 rounded-3xl p-12 text-center"
                            >
                                <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-400">
                                    <FilterX size={28} />
                                </div>
                                <h3 className="text-xl font-heading font-bold text-stone-800 mb-2">No se encontraron programas</h3>
                                <p className="text-stone-500 max-w-md mx-auto">
                                    Actualmente no hay programas programados que coincidan con estos filtros. Intenta seleccionar otras categorías o edades.
                                </p>
                                <button
                                    onClick={() => { setSelectedArea("Todas"); setSelectedAge("Todos"); }}
                                    className="mt-6 text-ayre-600 font-semibold hover:text-ayre-700 underline underline-offset-4"
                                >
                                    Limpiar todos los filtros
                                </button>
                            </motion.div>
                        ) : (
                            filteredProgramas.map((programa, idx) => {
                                const isExpanded = expandedId === programa.id;

                                return (
                                    <motion.div
                                        key={programa.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                                        className={cn(
                                            "bg-white rounded-3xl overflow-hidden shadow-soft border transition-all duration-300",
                                            isExpanded ? "border-ayre-200 shadow-soft-xl" : "border-stone-100 hover:border-ayre-100 hover:shadow-md"
                                        )}
                                    >
                                        {/* Header interactivo del Acordeón */}
                                        <div
                                            className={cn(
                                                "p-6 md:p-8 cursor-pointer flex flex-col md:flex-row justify-between gap-6 relative group transition-colors",
                                                isExpanded ? "bg-ayre-50/30" : "hover:bg-stone-50/50"
                                            )}
                                            onClick={() => toggleAccordion(programa.id)}
                                        >
                                            <div className="flex-1">
                                                <div className="flex flex-wrap items-center gap-2 mb-3">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-stone-100 text-stone-600 border border-stone-200">
                                                        <Activity size={12} /> {programa.area}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-ayre-50 text-ayre-700 border border-ayre-100">
                                                        <Users size={12} /> Para {programa.ageGroup}
                                                    </span>
                                                    {programa.modality === "Virtual" && (
                                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-100">
                                                            <MapPin size={12} /> Virtual
                                                        </span>
                                                    )}
                                                </div>

                                                <h3 className={cn(
                                                    "text-2xl font-heading font-bold mb-2 transition-colors",
                                                    isExpanded ? "text-ayre-700" : "text-stone-900 group-hover:text-ayre-600"
                                                )}>
                                                    {programa.name}
                                                </h3>
                                                <p className="text-stone-600">
                                                    {programa.shortDescription}
                                                </p>
                                            </div>

                                            {/* Info rápida derecha */}
                                            <div className="flex md:flex-col items-center md:items-end justify-between gap-4 md:pl-6 md:border-l border-stone-100 min-w-[140px]">
                                                <div className="flex flex-col items-start md:items-end gap-1">
                                                    <span className="text-xs font-bold text-stone-400 uppercase tracking-wide">Plazas disponibles</span>
                                                    <span className={cn(
                                                        "text-lg font-bold flex items-center gap-1.5",
                                                        programa.spots && programa.spots < 5 ? "text-orange-500" : "text-green-600"
                                                    )}>
                                                        {programa.spots} cupos
                                                    </span>
                                                </div>
                                                <div className={cn(
                                                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                                                    isExpanded ? "bg-ayre-600 text-white rotate-180" : "bg-stone-100 text-stone-400 group-hover:bg-ayre-100 group-hover:text-ayre-600"
                                                )}>
                                                    <ChevronDown size={20} />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Contenido Expandible (Detalle del Programa) */}
                                        <AnimatePresence>
                                            {isExpanded && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                                                    className="overflow-hidden border-t border-stone-100"
                                                >
                                                    <div className="p-6 md:p-8 bg-white/50 space-y-8">

                                                        <div className="prose prose-stone max-w-none">
                                                            <p className="text-lg leading-relaxed text-stone-700">
                                                                {programa.fullDescription}
                                                            </p>
                                                        </div>

                                                        {/* Grid de Detalles Operativos */}
                                                        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 bg-stone-50 rounded-2xl p-6 border border-stone-100">
                                                            {programa.startDate && (
                                                                <div className="flex items-start gap-3">
                                                                    <div className="mt-1 text-ayre-500"><Calendar size={20} /></div>
                                                                    <div>
                                                                        <h5 className="text-sm font-bold text-stone-900 mb-0.5">Inicio</h5>
                                                                        <p className="text-sm text-stone-600">{programa.startDate}</p>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {programa.schedule && (
                                                                <div className="flex items-start gap-3">
                                                                    <div className="mt-1 text-ayre-500"><Clock size={20} /></div>
                                                                    <div>
                                                                        <h5 className="text-sm font-bold text-stone-900 mb-0.5">Horario</h5>
                                                                        <p className="text-sm text-stone-600">{programa.schedule}</p>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {programa.price && (
                                                                <div className="flex items-start gap-3">
                                                                    <div className="mt-1 text-ayre-500"><Tag size={20} /></div>
                                                                    <div>
                                                                        <h5 className="text-sm font-bold text-stone-900 mb-0.5">Inversión</h5>
                                                                        <p className="text-sm text-stone-600 font-medium">{programa.price}</p>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {programa.duration && (
                                                                <div className="flex items-start gap-3">
                                                                    <div className="mt-1 text-ayre-500"><Calendar size={20} /></div>
                                                                    <div>
                                                                        <h5 className="text-sm font-bold text-stone-900 mb-0.5">Duración</h5>
                                                                        <p className="text-sm text-stone-600">{programa.duration}</p>
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {programa.instructors && (
                                                                <div className="flex items-start gap-3 md:col-span-2">
                                                                    <div className="mt-1 text-ayre-500"><GraduationCap size={20} /></div>
                                                                    <div>
                                                                        <h5 className="text-sm font-bold text-stone-900 mb-0.5">Impartido por</h5>
                                                                        <p className="text-sm text-stone-600">{programa.instructors.join(" • ")}</p>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                        {/* Beneficios */}
                                                        {programa.benefits && programa.benefits.length > 0 && (
                                                            <div>
                                                                <h4 className="font-heading font-bold text-stone-900 mb-4 flex items-center gap-2">
                                                                    <CheckCircle2 size={20} className="text-ayre-500" />
                                                                    ¿Qué lograrás en este programa?
                                                                </h4>
                                                                <ul className="grid sm:grid-cols-2 gap-3">
                                                                    {programa.benefits.map((benefit, i) => (
                                                                        <li key={i} className="flex items-start gap-2 text-stone-600">
                                                                            <span className="w-1.5 h-1.5 rounded-full bg-ayre-400 mt-2 flex-shrink-0" />
                                                                            <span className="text-sm leading-relaxed">{benefit}</span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}

                                                        {/* CTA */}
                                                        <div className="pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center gap-4 justify-between">
                                                            <div className="flex items-center gap-2 text-sm text-orange-600 bg-orange-50 px-4 py-2 rounded-full border border-orange-100">
                                                                <AlertCircle size={16} />
                                                                <span className="font-medium">Cupos limitados. Asegura tu lugar pronto.</span>
                                                            </div>
                                                            <Link
                                                                href={`${ROUTES.CONTACTO}?service=${programa.slug}`}
                                                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-ayre-600 text-white rounded-full font-semibold hover:bg-ayre-700 transition-all hover:shadow-glow-blue"
                                                            >
                                                                Reservar mi Cupo <ArrowRight size={18} />
                                                            </Link>
                                                        </div>

                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </section>
    );
}

export default ProgramasClient;
