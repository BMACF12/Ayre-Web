"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { ScrollReveal } from "@/components/animations";

const TESTIMONIALS = [
    {
        id: 1,
        name: "Andrea Jiménez",
        role: "Madre de familia",
        service: "Estimulación Temprana",
        content: "El progreso de mi bebé en estimulación temprana es increíble. Lo que más valoro es la paciencia y el amor con el que las terapeutas reciben a mi hijo cada día. Se siente como en casa.",
        rating: 5,
        image: "/images/testimonios_img1.png",
        color: "from-ayre-500 to-ayre-700",
        accent: "bg-ayre-50 text-ayre-600 border-ayre-100",
    },
    {
        id: 2,
        name: "Roberto Morales",
        role: "Paciente",
        service: "Fisioterapia",
        content: "Recuperar la movilidad de mi hombro después de la cirugía parecía imposible. Gracias al equipo de Ayre, no solo volví a mi rutina, sino que aprendí a cuidar mi cuerpo de forma integral.",
        rating: 5,
        image: "/images/testimonios_img2.png",
        color: "from-gold-500 to-gold-700",
        accent: "bg-gold-50 text-gold-700 border-gold-100",
    },
    {
        id: 3,
        name: "Sofía Vargas",
        role: "Madre de familia",
        service: "Tareas Dirigidas",
        content: "Mis hijos solían frustrarse con las tareas escolares. Ahora van motivados porque en Ayre les enseñan con técnicas que realmente entienden. Es un alivio enorme para nosotros como padres.",
        rating: 5,
        image: "/images/testimonios_img3.png",
        color: "from-ayre-400 to-ayre-600",
        accent: "bg-ayre-50 text-ayre-600 border-ayre-100",
    },
    {
        id: 4,
        name: "Pilar González",
        role: "Paciente",
        service: "Psicología",
        content: "Encontrar un acompañamiento tan humano y profesional fue clave para mi bienestar. No solo tratan el problema, sino que te brindan herramientas reales para la vida diaria.",
        rating: 5,
        image: "/images/testimonios_img4.png",
        color: "from-gold-400 to-gold-600",
        accent: "bg-gold-50 text-gold-700 border-gold-100",
    },
];

export function TestimonialsSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const current = TESTIMONIALS[currentIndex];

    const next = () => setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

    return (
        <section className="section relative overflow-hidden bg-stone-50">
            {/* Decoraciones de fondo */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(14,165,233,0.07),transparent_60%)] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.05),transparent_60%)] pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent" />

            <div className="container-ayre relative z-10">

                {/* Cabecera */}
                <ScrollReveal>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ayre-50 border border-ayre-100 text-ayre-700 text-sm font-semibold mb-5">
                                <Heart size={14} className="fill-ayre-500 text-ayre-500" />
                                <span>Comunidad AYRE</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-stone-900 leading-tight">
                                Historias que nos{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayre-600 to-ayre-400">
                                    llenan de propósito
                                </span>
                            </h2>
                        </div>
                        {/* Controles */}
                        <div className="flex items-center gap-3 shrink-0">
                            <button
                                onClick={prev}
                                className="w-12 h-12 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-500 hover:bg-ayre-500 hover:text-white hover:border-ayre-500 transition-all duration-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500"
                                aria-label="Testimonio Anterior"
                            >
                                <ArrowLeft size={20} aria-hidden="true" />
                            </button>
                            <span className="text-stone-400 font-mono text-sm tabular-nums" aria-live="polite">
                                {String(currentIndex + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
                            </span>
                            <button
                                onClick={next}
                                className="w-12 h-12 rounded-full border border-stone-200 bg-white flex items-center justify-center text-stone-500 hover:bg-ayre-500 hover:text-white hover:border-ayre-500 transition-all duration-300 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500"
                                aria-label="Siguiente Testimonio"
                            >
                                <ArrowRight size={20} aria-hidden="true" />
                            </button>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Tarjeta principal */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current.id}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -24 }}
                            transition={{ duration: 0.45, ease: "easeInOut" }}
                            className="grid lg:grid-cols-[320px_1fr] gap-0 rounded-[2rem] overflow-hidden border border-stone-200 shadow-xl"
                        >
                            {/* Columna izquierda: Foto + Info */}
                            <div className={`relative flex flex-col items-center justify-center p-10 bg-gradient-to-br ${current.color} text-white text-center`}>
                                {/* Foto */}
                                <div className="relative mb-6">
                                    <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white/30 shadow-xl">
                                        <Image
                                            src={current.image}
                                            alt={current.name}
                                            width={112}
                                            height={112}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    {/* Badge de servicio */}
                                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-xs font-bold text-white">
                                        {current.service}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mt-4 mb-1">{current.name}</h3>
                                <p className="text-sm text-white/70 mb-4">{current.role}</p>

                                {/* Estrellas */}
                                <div className="flex gap-1">
                                    {[...Array(current.rating)].map((_, i) => (
                                        <Star key={i} size={16} className="fill-white text-white" />
                                    ))}
                                </div>

                                {/* Decoración geométrica */}
                                <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/10 blur-2xl" />
                                <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-black/10 blur-xl" />
                            </div>

                            {/* Columna derecha: Texto */}
                            <div className="bg-white border-l border-stone-100 p-10 md:p-14 flex flex-col justify-center">
                                <Quote size={48} className="text-ayre-100 mb-6 -ml-1" />
                                <p className="text-xl md:text-2xl lg:text-3xl text-stone-700 font-heading leading-relaxed font-medium">
                                    "{current.content}"
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Miniaturas / Indicadores visuales */}
                    <div className="flex gap-4 mt-8 justify-center">
                        {TESTIMONIALS.map((t, i) => (
                            <button
                                key={t.id}
                                onClick={() => setCurrentIndex(i)}
                                aria-label={`Ver testimonio de ${t.name}`}
                                aria-current={i === currentIndex ? "true" : "false"}
                                className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 ${i === currentIndex
                                    ? "bg-ayre-600 text-white border-ayre-600 shadow-md scale-105"
                                    : "bg-white text-stone-500 border-stone-200 hover:border-ayre-200 hover:text-ayre-600"
                                    }`}
                            >
                                <Image
                                    src={t.image}
                                    alt={`Retrato de ${t.name}`}
                                    width={24}
                                    height={24}
                                    className="rounded-full object-cover"
                                />
                                <span className="hidden sm:inline text-xs font-semibold">{t.name.split(" ")[0]}</span>
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

export default TestimonialsSection;
