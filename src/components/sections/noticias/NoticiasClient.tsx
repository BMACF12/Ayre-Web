"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { getAllNoticias } from "@/lib/data/noticias";
import { FadeIn, ScrollReveal, StaggerChildren, StaggerItem } from "@/components/animations";
import { cn } from "@/lib/utils";
import { Clock, ArrowRight, User } from "lucide-react";

export function NoticiasClient() {
    const allPosts = useMemo(() => getAllNoticias(), []);

    // Obtenemos categorías activas dinámicas
    const availableCategories = useMemo(() => {
        const categories = Array.from(new Set(allPosts.map(post => post.category)));
        return categories;
    }, [allPosts]);

    const [selectedCategory, setSelectedCategory] = useState<string>("Todas");

    // Filtrado
    const filteredPosts = useMemo(() => {
        if (selectedCategory === "Todas") return allPosts;
        return allPosts.filter(post => post.category === selectedCategory);
    }, [allPosts, selectedCategory]);

    // Lógica para Hero: Si el filtro es "Todas", destacamos el post más reciente. Si hay filtros aplicados y hay varios posts, destacamos también el primero.
    const highlightedPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
    const gridPosts = filteredPosts.length > 1 ? filteredPosts.slice(1) : [];

    return (
        <section className="py-16 md:py-24 bg-stone-50 min-h-screen relative">
            <div className="container-ayre">

                {/* ─── Encabezado y Filtros ────────────────────────────────────────────── */}
                <ScrollReveal>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-stone-900 mb-6">
                                Conocimiento <span className="text-ayre-600">Compartido</span>
                            </h2>
                            <p className="text-stone-600 text-lg leading-relaxed">
                                Artículos redactados por nuestro propio equipo clínico para brindarte luz, herramientas y acompañamiento científico en el camino de la rehabilitación y el neurodesarrollo.
                            </p>
                        </div>

                        {/* Filtros estilo Píldoras */}
                        <div className="flex flex-wrap gap-2 md:justify-end">
                            <button
                                onClick={() => setSelectedCategory("Todas")}
                                className={cn(
                                    "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border",
                                    selectedCategory === "Todas"
                                        ? "bg-stone-900 text-white border-stone-900 shadow-md"
                                        : "bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-900"
                                )}
                            >
                                Todas
                            </button>
                            {availableCategories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={cn(
                                        "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border",
                                        selectedCategory === cat
                                            ? "bg-ayre-600 text-white border-ayre-600 shadow-md transform -translate-y-0.5"
                                            : "bg-white text-stone-600 border-stone-200 hover:border-ayre-300 hover:text-ayre-600"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>

                {filteredPosts.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-stone-100 shadow-soft">
                        <p className="text-stone-500 text-lg font-medium">Aún no hay artículos publicados en esta categoría.</p>
                        <button
                            onClick={() => setSelectedCategory("Todas")}
                            className="mt-6 text-ayre-600 font-bold hover:underline"
                        >
                            Ver todos los artículos
                        </button>
                    </div>
                ) : (
                    <div className="space-y-12 md:space-y-16">
                        {/* ─── Artículo Destacado (Hero Layout) ───────────────────────────────── */}
                        {highlightedPost && (
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={highlightedPost.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                    className="group relative bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-soft-xl border border-stone-100 flex flex-col lg:flex-row h-auto lg:h-[500px]"
                                >
                                    {/* Imagen Destacada (Mitad Izquierda en Desktop) */}
                                    <div className="relative w-full lg:w-1/2 h-[300px] lg:h-full overflow-hidden">
                                        <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                        <Image
                                            src={highlightedPost.coverImage}
                                            alt={highlightedPost.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            sizes="(max-width: 1024px) 100vw, 50vw"
                                            priority
                                        />
                                        {/* Badge Categoría flotando sobre la imagen */}
                                        <div className="absolute top-6 left-6 z-20">
                                            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-ayre-500/95 backdrop-blur-md text-white text-xs font-bold tracking-wide uppercase shadow-sm">
                                                {highlightedPost.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Contenido Destacado (Mitad Derecha en Desktop) */}
                                    <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                                        <div className="flex items-center gap-4 text-stone-500 text-sm font-medium mb-6">
                                            <span>{highlightedPost.date}</span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
                                            <span className="flex items-center gap-1.5">
                                                <Clock size={16} className="text-stone-400" />
                                                {highlightedPost.readTime} min lectura
                                            </span>
                                        </div>

                                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-stone-900 mb-6 leading-tight group-hover:text-ayre-600 transition-colors">
                                            <Link href={`/noticias/${highlightedPost.slug}`} className="focus:outline-none">
                                                <span className="absolute inset-0 z-0" aria-hidden="true" /> {/* Enlace expandido real */}
                                                {highlightedPost.title}
                                            </Link>
                                        </h3>

                                        <p className="text-stone-600 text-lg leading-relaxed mb-8 flex-1">
                                            {highlightedPost.excerpt}
                                        </p>

                                        {/* Autor Pequeño Inferior */}
                                        <div className="flex items-center gap-4 z-10 relative pointer-events-none">
                                            {highlightedPost.author.avatar ? (
                                                <Image
                                                    src={highlightedPost.author.avatar}
                                                    alt={highlightedPost.author.name}
                                                    width={48} height={48}
                                                    className="rounded-full border-2 border-white shadow-sm"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 border-2 border-white shadow-sm">
                                                    <User size={20} />
                                                </div>
                                            )}
                                            <div>
                                                <p className="text-sm font-bold text-stone-900">{highlightedPost.author.name}</p>
                                                <p className="text-xs text-ayre-600 font-medium">{highlightedPost.author.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        )}

                        {/* ─── Grid Secundario (Resto de Artículos) ────────────────────────────── */}
                        {gridPosts.length > 0 && (
                            <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                <AnimatePresence mode="popLayout">
                                    {gridPosts.map((post) => (
                                        <StaggerItem key={post.id}>
                                            <article className="group h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-soft border border-stone-100 transition-all duration-300 hover:shadow-soft-xl hover:-translate-y-1 relative">
                                                {/* Enlace estirado para clickear toda la tarjeta */}
                                                <Link href={`/noticias/${post.slug}`} className="absolute inset-0 z-10">
                                                    <span className="sr-only">Leer artículo completo: {post.title}</span>
                                                </Link>

                                                {/* Cabecera Imagen Tarjeta */}
                                                <div className="relative w-full h-[240px] overflow-hidden">
                                                    <Image
                                                        src={post.coverImage}
                                                        alt={post.title}
                                                        fill
                                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    />
                                                    {/* Filtro Hover sutil */}
                                                    <div className="absolute inset-0 bg-ayre-900/0 group-hover:bg-ayre-900/10 transition-colors duration-300" />

                                                    {/* Badge Categoría */}
                                                    <div className="absolute top-4 left-4 z-20">
                                                        <span className="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-ayre-700 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                                                            {post.category}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Cuerpo Tarjeta */}
                                                <div className="p-6 md:p-8 flex-1 flex flex-col">
                                                    <div className="flex items-center justify-between text-stone-400 text-xs font-medium mb-4">
                                                        <span>{post.date}</span>
                                                        <span className="flex items-center gap-1">
                                                            <Clock size={14} />
                                                            {post.readTime} min
                                                        </span>
                                                    </div>

                                                    <h3 className="text-xl font-heading font-bold text-stone-900 mb-3 leading-snug group-hover:text-ayre-600 transition-colors">
                                                        {post.title}
                                                    </h3>

                                                    <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
                                                        {post.excerpt}
                                                    </p>

                                                    <div className="pt-6 mt-auto border-t border-stone-100 flex items-center justify-between pointer-events-none relative z-20">
                                                        {/* Info del Autor Mini */}
                                                        <div className="flex items-center gap-3">
                                                            {post.author.avatar ? (
                                                                <Image
                                                                    src={post.author.avatar}
                                                                    alt={post.author.name}
                                                                    width={32} height={32}
                                                                    className="rounded-full bg-stone-100 object-cover border border-stone-200"
                                                                />
                                                            ) : (
                                                                <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 border border-stone-200">
                                                                    <User size={14} />
                                                                </div>
                                                            )}
                                                            <div className="flex flex-col">
                                                                <span className="text-xs font-bold text-stone-900 leading-none">{post.author.name}</span>
                                                            </div>
                                                        </div>

                                                        {/* Flechita decorativa hover */}
                                                        <div className="w-8 h-8 rounded-full bg-ayre-50 flex items-center justify-center text-ayre-500 transform transition-transform group-hover:bg-ayre-500 group-hover:text-white group-hover:translate-x-1">
                                                            <ArrowRight size={16} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </article>
                                        </StaggerItem>
                                    ))}
                                </AnimatePresence>
                            </StaggerChildren>
                        )}
                    </div>
                )}

            </div>
        </section>
    );
}

export default NoticiasClient;
