"use client";

import {
    motion,
    useReducedMotion,
    type Variants,
    type HTMLMotionProps,
} from "framer-motion";
import { type ReactNode } from "react";

// ─── Props ────────────────────────────────────────────────────────
interface ScrollRevealProps extends Omit<HTMLMotionProps<"div">, "variants"> {
    children: ReactNode;
    /**
     * Tipo de animación al revelar:
     * - "fadeUp"    → fade + subida (por defecto)
     * - "fade"      → solo fade
     * - "slideLeft" → desde izquierda
     * - "slideRight"→ desde derecha
     * - "zoom"      → zoom suave
     */
    preset?: "fadeUp" | "fade" | "slideLeft" | "slideRight" | "zoom";
    /** Retraso antes de iniciar la animación (segundos) */
    delay?: number;
    /** Duración de la animación (segundos) */
    duration?: number;
    /** Si true, anima solo una vez */
    once?: boolean;
    /** Fracción del elemento que debe ser visible para trigger (0-1) */
    amount?: number;
    /** Margen para el viewport trigger */
    viewportMargin?: string;
}

/** Presets de animación */
const presets: Record<string, Variants> = {
    fadeUp: {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 },
    },
    fade: {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    },
    slideLeft: {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0 },
    },
    slideRight: {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0 },
    },
    zoom: {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1 },
    },
};

/**
 * ScrollReveal — Wrapper con accesibilidad integrada vía useReducedMotion.
 * Si el usuario tiene activado "Reducir movimiento", las animaciones se omiten.
 * Es el componente de animación más robusto y recomendado para producción.
 *
 * @example
 * <ScrollReveal preset="fadeUp" delay={0.2}>
 *   <ServiceCard />
 * </ScrollReveal>
 */
export function ScrollReveal({
    children,
    preset = "fadeUp",
    delay = 0,
    duration = 0.7,
    once = true,
    amount = 0.1,
    viewportMargin = "250px",
    className,
    ...props
}: ScrollRevealProps) {
    // ← Respeta preferencias de accesibilidad del sistema operativo
    const reducedMotion = useReducedMotion();

    const baseVariant = presets[preset] ?? presets.fadeUp;

    const variants: Variants = {
        hidden: reducedMotion ? {} : baseVariant.hidden,
        visible: {
            ...(reducedMotion ? {} : (baseVariant.visible as object)),
            transition: {
                duration: reducedMotion ? 0 : duration,
                delay: reducedMotion ? 0 : delay,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            },
        },
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once, amount, margin: viewportMargin }}
            variants={variants}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export default ScrollReveal;
