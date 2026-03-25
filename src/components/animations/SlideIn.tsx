"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";
import { ANIMATION_DURATION, ANIMATION_EASING, VIEWPORT_MARGIN } from "./animation-config";

// ─── Props ────────────────────────────────────────────────────────
interface SlideInProps extends Omit<HTMLMotionProps<"div">, "variants"> {
    children: ReactNode;
    /** Dirección desde donde entra el elemento */
    direction?: "left" | "right" | "up" | "down";
    /** Distancia de desplazamiento inicial (px) */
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

/** Calcula el offset inicial según la dirección */
function getInitialOffset(direction: SlideInProps["direction"], distance: number) {
    switch (direction) {
        case "left": return { x: -distance, y: 0 };
        case "right": return { x: distance, y: 0 };
        case "up": return { x: 0, y: -distance };
        case "down": return { x: 0, y: distance };
        default: return { x: -distance, y: 0 };
    }
}

/**
 * SlideIn — Wrapper que desliza el contenido desde cualquier dirección.
 */
export function SlideIn({
    children,
    direction = "left",
    distance = 48,
    delay = 0,
    duration = ANIMATION_DURATION.slow,
    once = true,
    viewportMargin = VIEWPORT_MARGIN.default,
    className,
    ...props
}: SlideInProps) {
    const { x, y } = getInitialOffset(direction, distance);

    const variants: Variants = {
        hidden: {
            opacity: 0,
            x,
            y,
        },
        visible: {
            opacity: 1,
            x: 0,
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

export default SlideIn;
