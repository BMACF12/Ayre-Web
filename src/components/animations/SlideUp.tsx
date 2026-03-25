"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";
import { ANIMATION_DURATION, ANIMATION_EASING, VIEWPORT_MARGIN } from "./animation-config";

// ─── Props ────────────────────────────────────────────────────────
interface SlideUpProps extends Omit<HTMLMotionProps<"div">, "variants"> {
    children: ReactNode;
    /** Distancia vertical de desplazamiento inicial (px) */
    distance?: number;
    /** Retraso antes de iniciar la animación (segundos) */
    delay?: number;
    /** Duración de la animación (segundos) */
    duration?: number;
    /** Si true, anima solo una vez al entrar al viewport */
    once?: boolean;
    /** Margen para activar el viewport */
    viewportMargin?: string;
}

/**
 * SlideUp — Wrapper que desliza el contenido de abajo hacia arriba con fade.
 */
export function SlideUp({
    children,
    distance = 32,
    delay = 0,
    duration = ANIMATION_DURATION.slow,
    once = true,
    viewportMargin = VIEWPORT_MARGIN.default,
    className,
    ...props
}: SlideUpProps) {
    const variants: Variants = {
        hidden: {
            opacity: 0,
            y: distance,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration,
                delay,
                ease: ANIMATION_EASING.smooth,
            },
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

export default SlideUp;
