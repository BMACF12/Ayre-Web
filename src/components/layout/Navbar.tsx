"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";

const NAV_LINKS = [
    { name: "Inicio", path: ROUTES.HOME },
    { name: "Nosotros", path: ROUTES.NOSOTROS },
    { name: "Servicios", path: ROUTES.SERVICIOS },
    { name: "Equipo", path: ROUTES.EQUIPO },
    { name: "Galería", path: ROUTES.GALERIA },
];

export function Navbar() {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 20);
    });

    return (
        <>
            {/* ─── Píldora Flotante (Desktop & Tablet) ────────────────────── */}
            <motion.div
                className={cn(
                    "fixed left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl transition-all duration-300",
                    isScrolled ? "top-4" : "top-6"
                )}
            >
                <nav
                    className={cn(
                        "flex items-center justify-between border shadow-soft-xl rounded-[2rem] transition-all duration-300",
                        isScrolled
                            ? "bg-[#1A1A1A]/75 backdrop-blur-xl border-white/20 p-2"
                            : "bg-[#1A1A1A]/95 backdrop-blur-md border-white/10 p-3"
                    )}
                >

                    {/* Izquierda: Logo circular */}
                    <Link
                        href={ROUTES.HOME}
                        aria-label="Ir a la página de inicio"
                        className="relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white rounded-full overflow-hidden flex-shrink-0 group shadow-sm border border-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
                    >
                        <Image
                            src="/images/logo.png"
                            alt="Logo Centro AYRE"
                            width={32}
                            height={32}
                            className="object-contain transition-transform duration-300 group-hover:scale-110"
                            priority
                        />
                    </Link>

                    {/* Centro: Links de Navegación (Oculto en móvil pequeño) */}
                    <div className="hidden md:flex items-center gap-6 px-6">
                        {NAV_LINKS.map((link) => {
                            const isActive = pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    href={link.path}
                                    className={cn(
                                        "text-sm font-medium transition-colors hover:text-white relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] rounded-md px-2 py-1",
                                        isActive ? "text-white" : "text-stone-400"
                                    )}
                                >
                                    {link.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className="absolute -bottom-1 left-0 right-0 h-0.5 bg-ayre-400 rounded-full"
                                            transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Derecha: CTA / Contacto */}
                    <div className="hidden md:block flex-shrink-0">
                        <Link
                            href={ROUTES.CONTACTO}
                            className="inline-flex items-center justify-center px-6 py-2 bg-white text-stone-900 rounded-full text-sm font-bold hover:bg-ayre-50 hover:text-ayre-600 transition-all shadow-soft group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
                        >
                            Contáctanos
                        </Link>
                    </div>

                    {/* Toggle Móvil (Hamburguesa) */}
                    <button
                        type="button"
                        aria-expanded={isMobileMenuOpen}
                        aria-label={isMobileMenuOpen ? "Cerrar menú principal" : "Abrir menú principal"}
                        className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors flex-shrink-0 mr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                    </button>
                </nav>
            </motion.div>

            {/* ─── Menú Móvil Desplegable ───────────────────────────────────── */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed top-24 left-4 right-4 z-40 bg-[#1A1A1A]/95 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-soft-xl md:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            {NAV_LINKS.map((link) => {
                                const isActive = pathname === link.path;
                                return (
                                    <Link
                                        key={link.path}
                                        href={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={cn(
                                            "text-lg font-medium py-2 border-b border-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 rounded-md px-2",
                                            isActive ? "text-ayre-400" : "text-stone-300"
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <Link
                                href={ROUTES.CONTACTO}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="mt-4 flex items-center justify-center px-6 py-4 bg-white text-stone-900 rounded-full font-bold shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A]"
                            >
                                Contáctanos
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

export default Navbar;
