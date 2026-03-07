"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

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
 * Ideal para secciones de texto, cards y encabezados.
 *
 * @example
 * <SlideUp delay={0.1} distance={40}>
 *   <h2>Nuestros Servicios</h2>
 * </SlideUp>
 */
export function SlideUp({
    children,
    distance = 32,
    delay = 0,
    duration = 0.7,
    once = true,
    viewportMargin = "-80px",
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
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // ease-out-expo: arranque suave, final rápido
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
