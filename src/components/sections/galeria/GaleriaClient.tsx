"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { getAllGalleryItems, getGalleryCategories } from "@/lib/data/galeria";
import { GaleriaItem } from "@/lib/types";
import { FadeIn, ScrollReveal } from "@/components/animations";
import { cn } from "@/lib/utils";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export function GaleriaClient() {
    const allItems = useMemo(() => getAllGalleryItems(), []);
    const availableCategories = useMemo(() => getGalleryCategories(), []);

    const [selectedCategory, setSelectedCategory] = useState<string>("Todas");

    // Lightbox state
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    // Filtrar imágenes por categoría seleccionada
    const filteredItems = useMemo(() => {
        if (selectedCategory === "Todas") return allItems;
        return allItems.filter(item => item.category === selectedCategory);
    }, [allItems, selectedCategory]);

    // Handle Lightbox Navigation
    const openLightbox = (index: number) => {
        setSelectedIndex(index);
        // Prevenir scroll en el background cuando el lightbox se abre
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        setSelectedIndex(null);
        document.body.style.overflow = "auto";
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedIndex === null) return;
        setSelectedIndex(selectedIndex === 0 ? filteredItems.length - 1 : selectedIndex - 1);
    };

    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedIndex === null) return;
        setSelectedIndex(selectedIndex === filteredItems.length - 1 ? 0 : selectedIndex + 1);
    };

    // Keyboard navigation for Lightbox
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (selectedIndex === null) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowLeft") setSelectedIndex(prev => (prev === 0 ? filteredItems.length - 1 : prev! - 1));
            if (e.key === "ArrowRight") setSelectedIndex(prev => (prev === filteredItems.length - 1 ? 0 : prev! + 1));
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedIndex, filteredItems.length]);

    return (
        <section className="py-16 md:py-24 bg-stone-50 min-h-screen relative">
            <div className="container-ayre">

                {/* ─── Encabezado y Filtros ────────────────────────────────────────────── */}
                <ScrollReveal>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-stone-900 mb-6">
                                Capturando <span className="text-ayre-600">Momentos</span>
                            </h2>
                            <p className="text-stone-600 text-lg leading-relaxed">
                                Explora nuestros espacios, rutinas y convivencias. Una mirada transparente a las actividades que hacemos a diario y al entorno seguro que hemos construido.
                            </p>
                        </div>

                        {/* Botones de Filtro (Tabs) */}
                        <div className="flex flex-wrap gap-2 md:justify-end">
                            <button
                                onClick={() => setSelectedCategory("Todas")}
                                aria-pressed={selectedCategory === "Todas"}
                                className={cn(
                                    "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500",
                                    selectedCategory === "Todas"
                                        ? "bg-ayre-600 text-white border-ayre-600 shadow-md"
                                        : "bg-white text-stone-600 border-stone-200 hover:border-ayre-300 hover:text-ayre-600"
                                )}
                            >
                                Todas
                            </button>
                            {availableCategories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    aria-pressed={selectedCategory === cat}
                                    className={cn(
                                        "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500",
                                        selectedCategory === cat
                                            ? "bg-ayre-600 text-white border-ayre-600 shadow-md"
                                            : "bg-white text-stone-600 border-stone-200 hover:border-ayre-300 hover:text-ayre-600"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>


                {/* ─── Grid Masonry de Imágenes ────────────────────────────────────────── */}
                {/* Usamos columns nativas de CSS para lograr un Masonry perfecto y ligero */}
                <motion.div
                    layout
                    className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
                >
                    <AnimatePresence>
                        {filteredItems.map((item, index) => (
                            <motion.button
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                key={item.id}
                                aria-label={`Ver imagen en pantalla completa: ${item.title}`}
                                className="w-full text-left break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer shadow-soft bg-stone-200 block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ayre-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50"
                                onClick={() => openLightbox(index)}
                            >
                                {/* Contenedor de Altura Relativa para Masonry (aspect-auto) */}
                                {/* Usamos un div normal con un IMG nativo responsivo para Masonry puro */}
                                <Image
                                    src={item.imageUrl}
                                    alt={item.altText}
                                    width={800} // Valor base de referencia
                                    height={1200} // Alto referencial para mantener proporción
                                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />

                                {/* Overlay Hover con Ícono */}
                                <div className="absolute inset-0 bg-ayre-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center backdrop-blur-[2px]">
                                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md border border-white/30 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                        <ZoomIn size={24} aria-hidden="true" />
                                    </div>
                                </div>

                                {/* Etiqueta permanente de categoría pequeña */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold uppercase tracking-wider text-ayre-700 rounded-full shadow-sm">
                                        {item.category}
                                    </span>
                                </div>
                            </motion.button>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Mensaje de vacío si no hubieran fotos de esa categoría (Edge case) */}
                {filteredItems.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-stone-500 text-lg">No hay imágenes en esta categoría por el momento.</p>
                    </div>
                )}
            </div>

            {/* ─── Lightbox Animado a Pantalla Completa ────────────────────────────── */}
            <AnimatePresence>
                {selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
                        onClick={closeLightbox}
                    >
                        {/* Botón Cerrar */}
                        <button
                            onClick={closeLightbox}
                            aria-label="Cerrar vista de imagen"
                            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                            <X size={24} aria-hidden="true" />
                        </button>

                        {/* Controles Nav */}
                        <div className="absolute inset-y-0 left-4 flex items-center z-40 pointer-events-none">
                            <button
                                onClick={handlePrev}
                                aria-label="Ver imagen anterior"
                                className="w-12 h-12 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-ayre-600 transition-colors pointer-events-auto border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <ChevronLeft size={28} aria-hidden="true" />
                            </button>
                        </div>
                        <div className="absolute inset-y-0 right-4 flex items-center z-40 pointer-events-none">
                            <button
                                onClick={handleNext}
                                aria-label="Ver imagen siguiente"
                                className="w-12 h-12 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-ayre-600 transition-colors pointer-events-auto border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <ChevronRight size={28} aria-hidden="true" />
                            </button>
                        </div>

                        {/* Imagen Activa y Contenedor de Datos */}
                        <div
                            className="relative w-full max-w-6xl max-h-full flex flex-col md:flex-row items-center justify-center gap-8"
                            onClick={(e) => e.stopPropagation()} // Prevenir cierre si dan clic en la foto
                        >
                            {/* Imagen */}
                            <motion.div
                                key={selectedIndex} // Forza re-animación al cambiar de foto
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="relative w-full md:w-2/3 h-[50vh] md:h-[80vh] bg-stone-900 rounded-xl overflow-hidden shadow-2xl"
                            >
                                <Image
                                    src={filteredItems[selectedIndex].imageUrl}
                                    alt={filteredItems[selectedIndex].altText}
                                    fill
                                    className="object-contain"
                                    sizes="100vw"
                                    priority
                                />
                            </motion.div>

                            {/* Panel de Información Lateral/Inferior */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="w-full md:w-1/3 bg-stone-900/50 p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-md"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="px-3 py-1 bg-ayre-500/20 text-ayre-400 text-xs font-bold uppercase tracking-wider rounded-full border border-ayre-500/30">
                                        {filteredItems[selectedIndex].category}
                                    </span>
                                    {filteredItems[selectedIndex].date && (
                                        <span className="text-stone-400 text-sm">
                                            {filteredItems[selectedIndex].date}
                                        </span>
                                    )}
                                </div>

                                <h3 className="text-2xl font-heading font-bold text-white mb-4">
                                    {filteredItems[selectedIndex].title}
                                </h3>

                                {filteredItems[selectedIndex].description ? (
                                    <p className="text-stone-300 leading-relaxed text-sm md:text-base">
                                        {filteredItems[selectedIndex].description}
                                    </p>
                                ) : (
                                    <p className="text-stone-500 italic text-sm">Sin descripción adicional.</p>
                                )}

                                {/* Contador simple */}
                                <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center text-stone-500 text-sm font-medium">
                                    <span>Fotografía</span>
                                    <span>{selectedIndex + 1} de {filteredItems.length}</span>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

export default GaleriaClient;
