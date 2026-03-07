"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";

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
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1.0] as [number, number, number, number] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export default PageTransition;
