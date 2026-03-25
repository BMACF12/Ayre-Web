"use client";

import { motion, type HTMLMotionProps, type Easing, type Variants } from "framer-motion";
import { type ReactNode } from "react";
import { ANIMATION_DURATION, ANIMATION_EASING, VIEWPORT_MARGIN } from "./animation-config";

// ─── Variantes de animación ───────────────────────────────────────
const fadeInVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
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
    duration = ANIMATION_DURATION.base,
    once = true,
    viewportMargin = VIEWPORT_MARGIN.default,
    ease = ANIMATION_EASING.standard,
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
