"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Compass, CheckCircle2, UserCheck, ShieldCheck, Gamepad2, Users, BookOpen } from "lucide-react";
import { ScrollReveal } from "@/components/animations";
import { cn } from "@/lib/utils";

const PILARES = [
    {
        title: "Intervención Basada en Evidencia",
        desc: "Cada estrategia terapéutica de Centro AYRE se fundamenta en las últimas investigaciones científicas del desarrollo infantil y neuropediatría, garantizando intervenciones seguras y efectivas.",
        icon: ShieldCheck,
        color: "text-ayre-600",
        bg: "bg-ayre-100 border-ayre-200"
    },
    {
        title: "Centrado en el Interés del Niño",
        desc: "El juego y los intereses propios del paciente son el motor principal de la terapia. Un niño motivado maximiza su plasticidad cerebral y aprendizaje.",
        icon: Gamepad2,
        color: "text-gold-600",
        bg: "bg-gold-100 border-gold-200"
    },
    {
        title: "Integración Familiar",
        desc: "La familia no espera en la sala de estar; es entrenada y empoderada para que la intervención terapéutica continúe 24/7 en el entorno natural del niño.",
        icon: Users,
        color: "text-ayre-600",
        bg: "bg-ayre-100 border-ayre-200"
    },
    {
        title: "Abordaje Interdisciplinario Total",
        desc: "Nuestros especialistas en psicomotricidad, lenguaje, terapia ocupacional y psicología evalúan y planifican en conjunto, no de forma aislada.",
        icon: UserCheck,
        color: "text-gold-600",
        bg: "bg-gold-100 border-gold-200"
    }
];

export function PedagogicalApproachSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const translateY = useTransform(scrollYProgress, [0, 1], [50, -50]);

    return (
        <section ref={sectionRef} className="py-24 relative overflow-hidden">
            {/* Elementos decorativos de fondo unificados con el resto de secciones */}
            <div className="absolute left-[-5%] top-[10%] w-96 h-96 bg-ayre-200/30 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute right-[-5%] bottom-[10%] w-96 h-96 bg-gold-200/30 rounded-full blur-[100px] pointer-events-none" />

            <div className="container-ayre relative z-10">
                {/* Cabecera de la sección */}
                <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-24">
                    <ScrollReveal preset="fadeUp">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-ayre-50 border border-ayre-100 text-ayre-700 text-sm font-semibold mb-6">
                            <Compass size={18} />
                            <span>Nuestro ADN</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-stone-900 mb-6">
                            Cómo Trabajamos: <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayre-600 to-ayre-400">
                                El Enfoque AYRE
                            </span>
                        </h2>
                        <p className="text-lg md:text-xl text-stone-600 leading-relaxed text-pretty">
                            No solo ofrecemos terapias; diseñamos experiencias de aprendizaje significativas. Nuestro enfoque metodológico transforma la evidencia científica en juego, y la angustia familiar, en herramientas de empoderamiento diario.
                        </p>
                    </ScrollReveal>
                </div>

                {/* Grid principal */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Columna Izquierda: Texto e Imagen interactiva */}
                    <div className="relative">
                        <ScrollReveal preset="slideRight" className="relative z-10">
                            <div className="bg-white p-8 md:p-10 rounded-3xl border border-stone-100 shadow-soft relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-5">
                                    <BookOpen size={120} />
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-stone-900 mb-4 relative z-10">
                                    Del Diagnóstico a la Acción Práctica
                                </h3>
                                <p className="text-stone-600 mb-6 relative z-10 leading-relaxed">
                                    Comprendemos que recibir un diagnóstico es solo el punto de partida. En AYRE, traducimos reportes médicos y evaluaciones complejas en un plan de acción claro, estructurado y comprensible para toda la familia.
                                </p>
                                <ul className="space-y-4 relative z-10">
                                    {['Metas claras y medibles', 'Planes de transición a casa y escuela', 'Reevaluación constante del progreso'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-stone-700 font-medium">
                                            <div className="w-6 h-6 rounded-full bg-ayre-100 flex items-center justify-center text-ayre-600 shrink-0">
                                                <CheckCircle2 size={14} />
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </ScrollReveal>

                        {/* Bloque flotante decorativo con Framer Motion */}
                        <motion.div
                            style={{ y: translateY }}
                            className="hidden lg:flex absolute -bottom-12 -right-12 bg-white p-6 rounded-2xl shadow-xl border border-stone-100 items-center gap-4 z-20"
                        >
                            <div className="w-14 h-14 bg-gold-100 text-gold-600 rounded-full flex items-center justify-center shrink-0">
                                <Heart size={28} />
                            </div>
                            <div>
                                <p className="text-sm text-stone-500 font-medium">Prioridad Absoluta</p>
                                <p className="text-lg font-bold text-stone-900 font-heading">El Bienestar Emocional</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Columna Derecha: Pilares Grid */}
                    <div className="grid sm:grid-cols-2 gap-6 relative z-10">
                        {PILARES.map((pilar, idx) => (
                            <ScrollReveal
                                key={idx}
                                preset="zoom"
                                delay={idx * 0.1}
                            >
                                <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full flex flex-col group">
                                    <div className={cn(
                                        "w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110",
                                        pilar.bg, pilar.color
                                    )}>
                                        <pilar.icon size={24} />
                                    </div>
                                    <h4 className="text-lg font-heading font-bold text-stone-900 mb-3 group-hover:text-ayre-600 transition-colors">
                                        {pilar.title}
                                    </h4>
                                    <p className="text-sm text-stone-600 leading-relaxed flex-grow">
                                        {pilar.desc}
                                    </p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
