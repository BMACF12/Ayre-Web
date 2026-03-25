"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { ANIMATION_DURATION, ANIMATION_EASING } from "./animation-config";

interface PageTransitionProps {
    children: ReactNode;
    className?: string;
}

/**
 * PageTransition — Wrapper global para animar la transición entre páginas distintas.
 * Se utiliza directamente en el RootLayout envolviendo a {children}.
 */
export function PageTransition({ children, className }: PageTransitionProps) {
    const pathname = usePathname();

    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
                duration: ANIMATION_DURATION.fast, 
                ease: ANIMATION_EASING.standard 
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export default PageTransition;
