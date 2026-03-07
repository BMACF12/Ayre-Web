"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * AnimatedCounter — Anima números incrementales desde 0 hasta el número objetivo.
 * Se suele utilizar para estadísticas en secciones como StatsSection.
 */
export function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
    const [isVisible, setIsVisible] = useState(false);

    // Spring animado que va de 0 a `value`
    const spring = useSpring(0, {
        stiffness: 75,
        damping: 15,
        duration: duration * 1000
    });

    // Transformación para redondear y mostrar el número sin decimales
    const displayValue = useTransform(spring, (current) => Math.round(current).toString());

    useEffect(() => {
        if (isVisible) spring.set(value);
    }, [isVisible, value, spring]);

    return (
        <motion.span
            onViewportEnter={() => setIsVisible(true)}
            viewport={{ once: true, margin: "-50px" }}
        >
            {displayValue}
        </motion.span>
    );
}

export default AnimatedCounter;
