"use client";

import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

// ─── Variantes del contenedor ─────────────────────────────────────
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            // staggerChildren: delay entre cada hijo
            staggerChildren: 0.1,
            // delayChildren: delay antes del primer hijo
            delayChildren: 0,
        },
    },
};

// ─── Variantes de cada hijo ────────────────────────────────────────
const childVariantsSlideUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        },
    },
};

const childVariantsFade: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number],
        },
    },
};

const childVariantsScale: Variants = {
    hidden: { opacity: 0, scale: 0.88 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: [0.175, 0.885, 0.32, 1.275] as [number, number, number, number],
        },
    },
};

// ─── Props ────────────────────────────────────────────────────────
interface StaggerChildrenProps extends Omit<HTMLMotionProps<"div">, "variants"> {
    children: ReactNode;
    /** Tiempo entre animación de cada hijo (segundos) */
    staggerDelay?: number;
    /** Delay inicial antes del primer hijo (segundos) */
    delayChildren?: number;
    /** Tipo de animación que reciben los hijos */
    childAnimation?: "slideUp" | "fade" | "scale";
    /** Si true, anima solo una vez al entrar al viewport */
    once?: boolean;
    /** Margen para activar el viewport */
    viewportMargin?: string;
    /** Tag HTML del contenedor */
    as?: "div" | "ul" | "ol" | "section";
}

/**
 * StaggerChildren — Orquesta la animación de múltiples hijos en cascada.
 * Los hijos directos animan automáticamente con un delay incremental.
 *
 * @example
 * <StaggerChildren staggerDelay={0.15} childAnimation="slideUp">
 *   <Card />
 *   <Card />
 *   <Card />
 * </StaggerChildren>
 */
export function StaggerChildren({
    children,
    staggerDelay = 0.1,
    delayChildren = 0,
    childAnimation = "slideUp",
    once = true,
    viewportMargin = "-80px",
    className,
    as: Tag = "div",
    ...props
}: StaggerChildrenProps) {
    const containerVars: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: staggerDelay,
                delayChildren,
            },
        },
    };

    const childVars =
        childAnimation === "fade"
            ? childVariantsFade
            : childAnimation === "scale"
                ? childVariantsScale
                : childVariantsSlideUp;

    const MotionTag = motion[Tag] as typeof motion.div;

    return (
        <MotionTag
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: viewportMargin }}
            variants={containerVars}
            className={className}
            {...(props as Omit<HTMLMotionProps<"div">, "variants">)}
        >
            {/* Renderiza los hijos directamente. Deben ser componentes StaggerItem o motion que pasen los variants de framer-motion */}
            {children}
        </MotionTag>
    );
}

// ─── Item individual para usar dentro de StaggerChildren ─────────
interface StaggerItemProps {
    children: ReactNode;
    className?: string;
}

/**
 * StaggerItem — Item hijo para usar dentro de StaggerChildren.
 * Útil cuando necesitas más control sobre el markup de cada hijo.
 *
 * @example
 * <StaggerChildren>
 *   <StaggerItem><Card /></StaggerItem>
 *   <StaggerItem><Card /></StaggerItem>
 * </StaggerChildren>
 */
export function StaggerItem({ children, className }: StaggerItemProps) {
    return (
        <motion.div variants={childVariantsSlideUp} className={className}>
            {children}
        </motion.div>
    );
}

export default StaggerChildren;
