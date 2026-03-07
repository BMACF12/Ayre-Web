"use client";

import { motion, type Variants, type HTMLMotionProps, type Easing } from "framer-motion";
import { type ReactNode } from "react";

// ─── Variantes de animación ───────────────────────────────────────
const fadeInVariants: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number], // cubic-bezier ease
        },
    },
};

// ─── Props ────────────────────────────────────────────────────────
interface FadeInProps extends Omit<HTMLMotionProps<"div">, "variants"> {
    children: ReactNode;
    /** Retraso antes de iniciar la animación (segundos) */
    delay?: number;
    /** Duración de la animación (segundos) */
    duration?: number;
    /** Si true, anima cada vez que entra al viewport */
    once?: boolean;
    /** Margen para activar el viewport (ej: "-100px") */
    viewportMargin?: string;
    /** Easing de la animación */
    ease?: Easing;
}

/**
 * FadeIn — Wrapper que hace aparecer su contenido con un fade suave.
 *
 * @example
 * <FadeIn delay={0.2}>
 *   <p>Texto que aparece con fade</p>
 * </FadeIn>
 */
export function FadeIn({
    children,
    delay = 0,
    duration = 0.6,
    once = true,
    viewportMargin = "250px",
    ease = [0.25, 0.1, 0.25, 1.0] as [number, number, number, number],
    className,
    ...props
}: FadeInProps) {
    const variants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { duration, delay, ease },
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

export default FadeIn;
