"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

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
 * Ideal para tarjetas de servicios, íconos y elementos de UI que deben "aparecer".
 *
 * @example
 * <ScaleIn delay={0.3} spring>
 *   <div className="card">Testimonio</div>
 * </ScaleIn>
 */
export function ScaleIn({
    children,
    from = 0.85,
    delay = 0,
    duration = 0.5,
    spring = false,
    once = true,
    viewportMargin = "-80px",
    className,
    ...props
}: ScaleInProps) {
    const transition = spring
        ? {
            type: "spring" as const,
            stiffness: 260,
            damping: 20,
            delay,
        }
        : {
            duration,
            delay,
            ease: [0.175, 0.885, 0.32, 1.275] as [number, number, number, number], // ease-spring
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
