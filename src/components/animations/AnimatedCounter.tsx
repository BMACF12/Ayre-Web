"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { VIEWPORT_MARGIN } from "./animation-config";

/**
 * AnimatedCounter — Anima números incrementales desde 0 hasta el número objetivo.
 */
export function AnimatedCounter({ value }: { value: number }) {
    const [isVisible, setIsVisible] = useState(false);

    // Spring animado que va de 0 a `value`
    const spring = useSpring(0, {
        stiffness: 80,
        damping: 20,
        restDelta: 0.001
    });

    // Transformación para redondear y mostrar el número sin decimales
    const displayValue = useTransform(spring, (current) => Math.round(current).toLocaleString());

    useEffect(() => {
        if (isVisible) spring.set(value);
    }, [isVisible, value, spring]);

    return (
        <motion.span
            onViewportEnter={() => setIsVisible(true)}
            viewport={{ once: true, margin: VIEWPORT_MARGIN.default }}
        >
            {displayValue}
        </motion.span>
    );
}

export default AnimatedCounter;
