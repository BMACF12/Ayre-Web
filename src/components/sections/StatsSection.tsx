"use client";

import { useRef, useEffect, useState } from "react";
import { useInView, useAnimation, motion } from "framer-motion";
import { Users, Star, Activity, Sparkles } from "lucide-react";

// Componente individual para el contador numérico animado
function AnimatedCounter({ from = 0, to, duration = 2 }: { from?: number; to: number; duration?: number }) {
    const nodeRef = useRef<HTMLSpanElement>(null);
    const inView = useInView(nodeRef, { once: true, margin: "-50px" });
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (!inView || hasAnimated) return;
        setHasAnimated(true);

        let startTime: number;
        const node = nodeRef.current;

        const updateCounter = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = (timestamp - startTime) / (duration * 1000);

            if (progress < 1) {
                const currentVal = Math.floor(from + (to - from) * (1 - Math.pow(1 - progress, 3))); // EaseOutCubic
                if (node) node.textContent = currentVal.toString();
                requestAnimationFrame(updateCounter);
            } else {
                if (node) node.textContent = to.toString();
            }
        };

        requestAnimationFrame(updateCounter);
    }, [inView, from, to, duration, hasAnimated]);

    return <span ref={nodeRef}>{from}</span>;
}

const STATS = [
    {
        id: "familias",
        value: 500,
        suffix: "+",
        title: "Familias Atendidas",
        description: "Confían en nuestro acompañamiento",
        icon: Users,
    },
    {
        id: "experiencia",
        value: 12,
        suffix: "+",
        title: "Profesionales",
        description: "Un equipo multidisciplinario experto",
        icon: Star,
    },
    {
        id: "programas",
        value: 4,
        suffix: "",
        title: "Áreas de Especialidad",
        description: "Psicología, fisio, estimulación y clases",
        icon: Activity,
    },
    {
        id: "satisfaccion",
        value: 100,
        suffix: "%",
        title: "Enfoque Humano",
        description: "Calidez en cada paso del proceso",
        icon: Sparkles,
    },
];

export function StatsSection() {
    return (
        <section className="section bg-ayre-900 relative overflow-hidden text-white" id="impacto">
            {/* Decors de fondo oscuros/verdes para que cruce visualmente */}
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(46,166,115,0.15),transparent_50%)] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.08),transparent_50%)] pointer-events-none" />

            <div className="container-ayre relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-white">
                        Nuestro Impacto en Números
                    </h2>
                    <p className="text-ayre-100 text-lg">
                        Transformamos vidas acompañando el desarrollo genuino con calidez y resultados tangibles.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-x-0 lg:divide-x divide-ayre-700/50">
                    {STATS.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="flex flex-col items-center text-center px-4"
                        >
                            <div className="w-14 h-14 rounded-full bg-ayre-800/50 flex items-center justify-center mb-6 text-gold-400 backdrop-blur-sm border border-ayre-700/50">
                                <stat.icon size={28} aria-hidden="true" />
                            </div>

                            <div className="flex items-baseline justify-center mb-2 font-heading font-bold text-5xl md:text-6xl tracking-tight text-white drop-shadow-lg">
                                <AnimatedCounter to={stat.value} duration={2.5} />
                                <span className="text-gold-400 ml-1 drop-shadow-md">{stat.suffix}</span>
                            </div>

                            <h3 className="text-xl font-bold mb-2 text-ayre-50">
                                {stat.title}
                            </h3>

                            <p className="text-sm text-ayre-200/80 max-w-[200px] mx-auto hidden sm:block">
                                {stat.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default StatsSection;
