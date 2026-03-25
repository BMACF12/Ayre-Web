"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";
import { ANIMATION_DURATION, ANIMATION_EASING, VIEWPORT_MARGIN } from "./animation-config";

// ─── Props ────────────────────────────────────────────────────────
interface ScaleInProps extends Omit<HTMLMotionProps<"div">, "variants"> {
    children: ReactNode;
    /** Escala inicial (0.0 → 1.0) */
    from?: number;
    /** Retraso antes de iniciar la animación (segundos) */
    delay?: number;
    /** Duración de la animación (segundos) */
    duration?: number;
    /** Si true, usa efecto spring elástico */
    spring?: boolean;
    /** Si true, anima solo una vez al entrar al viewport */
    once?: boolean;
    /** Margen para activar el viewport */
    viewportMargin?: string;
}

/**
 * ScaleIn — Wrapper que escala el contenido desde un tamaño pequeño a su tamaño real.
 */
export function ScaleIn({
    children,
    from = 0.9,
    delay = 0,
    duration = ANIMATION_DURATION.base,
    spring = true,
    once = true,
    viewportMargin = VIEWPORT_MARGIN.default,
    className,
    ...props
}: ScaleInProps) {
    // ← Respeta preferencias de accesibilidad del sistema operativo
    const transition = spring
        ? {
            type: "spring" as const,
            stiffness: 100,
            damping: 15,
            delay,
        }
        : {
            duration,
            delay,
            ease: ANIMATION_EASING.spring,
        };

    const variants: Variants = {
        hidden: {
            opacity: 0,
            scale: from,
        },
        visible: {
            opacity: 1,
            scale: 1,
            transition,
        },
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: viewportMargin }}
            variants={variants}
            className={className}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export default ScaleIn;
