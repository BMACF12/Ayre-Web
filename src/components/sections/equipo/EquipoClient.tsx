"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getAllTeamMembers } from "@/lib/data/equipo";
import { MiembroEquipo } from "@/lib/types";
import { FadeIn, ScrollReveal, StaggerChildren, StaggerItem } from "@/components/animations";
import { ChevronRight, ChevronLeft, GraduationCap, Quote, Linkedin, Instagram, Mail, Award, RotateCw } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Tarjeta individual 3D.
 */
function TeamFlipCard({ member, index }: { member: MiembroEquipo, index: number }) {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => setIsFlipped(!isFlipped);

    return (
        <StaggerItem>
            <div
                className="relative w-full h-[550px] sm:h-[600px] group [perspective:1500px]"
            // [perspective:1500px] para darle profundidad Tailwind nativo 
            >
                {/* Contenedor que rota */}
                <motion.div
                    className="w-full h-full relative [transform-style:preserve-3d] transition-shadow duration-300"
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                >

                    {/* ─── CARA DELANTERA (FRONT) ───────────────────────────────── */}
                    <div
                        className={cn(
                            "absolute inset-0 w-full h-full rounded-[2rem] overflow-hidden bg-white shadow-soft border border-stone-100 flex flex-col [backface-visibility:hidden]",
                            // La cara delantera siempre está en 0 grados
                            isFlipped ? "pointer-events-none" : "pointer-events-auto"
                        )}
                    >
                        {/* Imagen - Mitad superior */}
                        <div className="relative w-full h-[55%] bg-stone-100 overflow-hidden">
                            {/* Un poco de overlay para que la foto no se vea plana */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                            <Image
                                src={member.photoUrl}
                                alt={`Fotografía de ${member.name}`}
                                fill
                                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            {/* Badge Especialidad flotante */}
                            <div className="absolute bottom-4 left-6 z-20">
                                <span className="inline-flex items-center px-3 py-1 rounded-full bg-ayre-500/90 backdrop-blur-sm text-white text-xs font-bold tracking-wide uppercase shadow-sm">
                                    {member.specialty}
                                </span>
                            </div>
                        </div>

                        {/* Info Front - Mitad inferior */}
                        <div className="flex-1 p-6 md:p-8 flex flex-col">
                            <h3 className="text-2xl font-bold font-heading text-stone-900 mb-1">{member.name}</h3>
                            <p className="text-ayre-600 font-semibold text-sm mb-4">{member.role}</p>

                            <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-1">
                                {member.shortBio}
                            </p>

                            <button
                                onClick={handleFlip}
                                aria-expanded={isFlipped}
                                aria-label={`Ver perfil completo de ${member.name}`}
                                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-50 text-stone-700 font-semibold hover:bg-ayre-50 hover:text-ayre-700 transition-colors border border-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500"
                            >
                                <RotateCw size={16} className="text-ayre-500" aria-hidden="true" />
                                Ver Perfil Completo
                            </button>
                        </div>
                    </div>


                    {/* ─── CARA TRASERA (BACK) ─────────────────────────────────── */}
                    <div
                        className={cn(
                            "absolute inset-0 w-full h-full rounded-[2rem] bg-ayre-950 text-stone-100 shadow-soft-xl overflow-y-auto overflow-x-hidden [backface-visibility:hidden] flex flex-col",
                            // La cara trasera empieza girada 180°
                            "[transform:rotateY(180deg)] custom-scrollbar",
                            !isFlipped ? "pointer-events-none" : "pointer-events-auto"
                        )}
                    >
                        <div className="p-8 flex flex-col min-h-full">

                            {/* Encabezado del Back */}
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h4 className="text-xl font-bold font-heading text-white mb-1">{member.name}</h4>
                                    <p className="text-ayre-300 text-xs font-semibold uppercase tracking-wider">{member.role}</p>
                                </div>
                                <button
                                    onClick={handleFlip}
                                    className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                    aria-label={`Volver atrás, cerrar perfil de ${member.name}`}
                                >
                                    <ChevronLeft size={20} aria-hidden="true" />
                                </button>
                            </div>

                            {/* Cita/Filosofía (si existe) */}
                            {member.quote && (
                                <div className="mb-6 relative">
                                    <Quote size={32} className="absolute -top-2 -left-2 text-ayre-500/30 rotate-180" />
                                    <p className="text-ayre-50 font-medium italic text-sm md:text-base pl-6 relative z-10 leading-relaxed">
                                        "{member.quote}"
                                    </p>
                                </div>
                            )}

                            {/* Bio Completa */}
                            <div className="mb-6">
                                <h5 className="flex items-center gap-2 text-ayre-400 font-bold mb-3 border-b border-white/10 pb-2">
                                    Trayectoria
                                </h5>
                                <p className="text-sm text-stone-300 leading-relaxed">
                                    {member.fullBio}
                                </p>
                            </div>

                            {/* Títulos y Certificaciones */}
                            <div className="mb-8 flex-1">
                                <h5 className="flex items-center gap-2 text-ayre-400 font-bold mb-3 border-b border-white/10 pb-2">
                                    <Award size={16} /> Credenciales
                                </h5>
                                <ul className="space-y-2">
                                    {member.qualifications.map((qual, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-stone-200">
                                            <GraduationCap size={16} className="mt-0.5 text-ayre-500 flex-shrink-0" />
                                            <span>{qual}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Footer del Back (Redes/Info) */}
                            <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                                <span className="text-xs text-stone-400 font-medium bg-white/5 px-3 py-1.5 rounded-full">
                                    {member.experienceYears}+ años de experiencia
                                </span>

                                {member.socials && (
                                    <div className="flex gap-2">
                                        {member.socials.linkedin && (
                                            <a href={member.socials.linkedin} target="_blank" rel="noreferrer" aria-label={`Perfil de LinkedIn de ${member.name}`} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-ayre-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                                <Linkedin size={14} aria-hidden="true" />
                                            </a>
                                        )}
                                        {member.socials.instagram && (
                                            <a href={member.socials.instagram} target="_blank" rel="noreferrer" aria-label={`Perfil de Instagram de ${member.name}`} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                                <Instagram size={14} aria-hidden="true" />
                                            </a>
                                        )}
                                        {member.socials.email && (
                                            <a href={`mailto:${member.socials.email}`} aria-label={`Enviar correo electrónico a ${member.name}`} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-ayre-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                                <Mail size={14} aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </StaggerItem>
    );
}

export function EquipoClient() {
    // Almacenamos el equipo entero. Si en un futuro quieres filtros por especialidad, usamos useState para filtrar.
    const equipo = getAllTeamMembers();

    return (
        <section className="py-20 md:py-32 bg-stone-50 relative overflow-hidden">
            {/* Decors de fondo */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-ayre-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

            <div className="container-ayre relative z-10">
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-20 md:mb-24">
                        <span className="inline-block py-1 px-3 rounded-full bg-ayre-100 text-ayre-600 text-sm font-bold tracking-wider uppercase mb-4">
                            Perfiles Profesionales
                        </span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-stone-900 mb-6">
                            Conoce a los <span className="text-ayre-600">expertos</span> detrás de AYRE
                        </h2>
                        <p className="text-lg md:text-xl text-stone-600 leading-relaxed text-balance">
                            Un grupo multidisciplinario de especialistas apasionados por tu bienestar y el de tu familia. Mezclamos ciencia, experiencia y mucha calidez humana.
                        </p>
                    </div>
                </ScrollReveal>

                {/* Grid 3D de Tarjetas */}
                <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {equipo.map((member, idx) => (
                        <TeamFlipCard key={member.id} member={member} index={idx} />
                    ))}
                </StaggerChildren>
            </div>
        </section>
    );
}
