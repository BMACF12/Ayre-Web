"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, MessageSquare, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { FadeIn, ScrollReveal } from "@/components/animations";

const TESTIMONIALS = [
    {
        id: 1,
        name: "Andrea Jiménez",
        role: "Madre de familia - Estimulación",
        content: "El progreso de mi bebé en estimulación temprana es increíble. Lo que más valoro es la paciencia y el amor con el que las terapeutas reciben a mi hijo cada día. Se siente como en casa.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/44.jpg" // Placeholder premium
    },
    {
        id: 2,
        name: "Roberto Morales",
        role: "Paciente de Fisioterapia",
        content: "Recuperar la movilidad de mi hombro después de la cirugía parecía imposible. Gracias al equipo de Ayre, no solo volví a mi rutina, sino que aprendí a cuidar mi cuerpo de forma integral.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        id: 3,
        name: "Sofía Vargas",
        role: "Madre de familia - Tareas Dirigidas",
        content: "Mis hijos solían frustrarse con las tareas escolares. Ahora van motivados porque en Ayre les enseñan con técnicas que realmente entienden. Es un alivio enorme para nosotros como padres.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        id: 4,
        name: "Pilar González",
        role: "Paciente de Psicología",
        content: "Encontrar un acompañamiento tan humano y profesional fue clave para mi bienestar. No solo tratan el problema, sino que te brindan herramientas reales para la vida diaria.",
        rating: 5,
        image: "https://randomuser.me/api/portraits/women/33.jpg"
    }
];

export function TestimonialsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    };

    return (
        <section className="section relative overflow-hidden">
            {/* Background Orbs para coherencia visual */}
            <div className="absolute -left-[5%] top-1/4 w-96 h-96 bg-ayre-200/30 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
            <div className="absolute -right-[5%] bottom-1/4 w-96 h-96 bg-gold-200/20 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

            <div className="container-ayre relative z-10">
                <ScrollReveal>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-ayre-50 border border-ayre-100 text-ayre-700 text-sm font-semibold mb-4">
                            <MessageSquare size={16} />
                            <span>Comunidad AYRE</span>
                        </div>
                        <h2 className="text-display-sm md:text-display-md font-heading font-bold text-stone-900 mb-6">
                            Historias que nos <span className="text-gradient-ayre">llenan de propósito</span>
                        </h2>
                        <p className="text-stone-600 text-lg">
                            Nuestra mayor satisfacción es ver el crecimiento y bienestar de cada paciente y familia que confía en nosotros.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="relative max-w-5xl mx-auto">
                    <div className="relative overflow-hidden px-4 py-12">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="grid md:grid-cols-[1fr_2fr] gap-8 items-center bg-white/80 backdrop-blur-xl border border-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(42,154,94,0.06)]"
                            >
                                {/* Imagen y Info del Testimonio */}
                                <div className="flex flex-col items-center text-center md:items-start md:text-left">
                                    <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden shadow-soft border-4 border-white mb-6">
                                        <img
                                            src={TESTIMONIALS[currentIndex].image}
                                            alt={TESTIMONIALS[currentIndex].name}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                    </div>
                                    <h3 className="text-xl font-bold text-stone-900 mb-1">{TESTIMONIALS[currentIndex].name}</h3>
                                    <p className="text-sm font-medium text-ayre-600 mb-4">{TESTIMONIALS[currentIndex].role}</p>
                                    <div className="flex gap-1">
                                        {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                                            <Star key={i} size={16} className="fill-gold-500 text-gold-500" />
                                        ))}
                                    </div>
                                </div>

                                {/* Contenido del Testimonio */}
                                <div className="relative">
                                    {/* Quote Icon decorativo */}
                                    <Quote size={80} className="absolute -top-10 -left-6 text-ayre-100/50 -z-0" />

                                    <div className="relative z-10">
                                        <p className="text-xl md:text-2xl text-stone-700 italic leading-relaxed font-heading font-medium">
                                            "{TESTIMONIALS[currentIndex].content}"
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Controles de Navegación */}
                    <div className="flex justify-center gap-4 mt-8">
                        <button
                            onClick={prev}
                            className="w-12 h-12 rounded-full bg-white border border-stone-100 flex items-center justify-center text-stone-600 hover:bg-ayre-500 hover:text-white transition-all shadow-sm hover:shadow-glow-green"
                            aria-label="Testimonio anterior"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={next}
                            className="w-12 h-12 rounded-full bg-white border border-stone-100 flex items-center justify-center text-stone-600 hover:bg-ayre-500 hover:text-white transition-all shadow-sm hover:shadow-glow-green"
                            aria-label="Siguiente testimonio"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    {/* Indicadores de progreso */}
                    <div className="flex justify-center gap-2 mt-6">
                        {TESTIMONIALS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentIndex(i)}
                                className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? "w-8 bg-ayre-500" : "w-2 bg-stone-300 hover:bg-stone-400"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TestimonialsSection;
