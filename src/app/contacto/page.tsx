import { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { FadeIn, ScrollReveal, StaggerChildren, StaggerItem } from "@/components/animations";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Contacto | Centro AYRE",
    description: "Ponte en contacto con nuestro equipo de profesionales. Agenda tu primera consulta de evaluación y da el primer paso hacia tu bienestar.",
};

export default function ContactoPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Contacto ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-[#1A1A1A] text-white">
                <div className="absolute right-0 bottom-0 w-full h-[500px] bg-[radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.15),transparent_60%)] pointer-events-none" />
                <div className="absolute left-0 top-0 w-full h-[500px] bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.1),transparent_50%)] pointer-events-none" />

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-ayre-200 text-sm font-semibold mb-6">
                            <Send size={18} />
                            <span>Contacto</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight">
                            Hablemos de <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayre-400 to-ayre-200">
                                tu bienestar
                            </span>
                        </h1>
                        <p className="text-lg md:text-2xl text-ayre-100/90 leading-relaxed text-pretty">
                            Estamos listos para escuchar tu historia. Nuestro equipo multidisciplinario está aquí para ofrecerte el mejor enfoque para ti o tu familia.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* ─── Contenido Principal ──────────────────────────────────────────────── */}
            <section className="py-16 md:py-24 relative overflow-hidden">
                <div className="absolute left-[-10%] top-[20%] w-[500px] h-[500px] bg-ayre-200/30 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
                <div className="absolute right-[-10%] bottom-[10%] w-[500px] h-[500px] bg-gold-200/30 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />

                <div className="container-ayre relative z-10">
                    <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">

                        {/* Columna Izquierda: Información de Contacto */}
                        <div className="lg:col-span-5 space-y-10 lg:pr-8">
                            <ScrollReveal preset="fadeUp">
                                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-stone-900 mb-6">
                                    Estamos aquí <span className="text-ayre-600">para ti</span>
                                </h2>
                                <p className="text-stone-600 text-lg leading-relaxed mb-10">
                                    Responderemos a tus inquietudes lo antes posible. También puedes visitarnos o llamarnos directamente para atención inmediata.
                                </p>

                                <StaggerChildren className="space-y-8">
                                    {/* Dirección */}
                                    <StaggerItem>
                                        <div className="flex gap-4 group">
                                            <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-center justify-center text-ayre-500 group-hover:bg-ayre-50 group-hover:border-ayre-200 transition-colors flex-shrink-0">
                                                <MapPin size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-heading font-bold text-stone-900 mb-1">Visítanos</h4>
                                                <p className="text-stone-600 leading-relaxed">
                                                    {SITE_CONFIG.contact.address}
                                                </p>
                                                <a href={SITE_CONFIG.contact.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-ayre-600 hover:text-ayre-700 mt-2 hover:underline">
                                                    Ver en Google Maps
                                                </a>
                                            </div>
                                        </div>
                                    </StaggerItem>

                                    {/* Teléfonos */}
                                    <StaggerItem>
                                        <div className="flex gap-4 group">
                                            <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-center justify-center text-ayre-500 group-hover:bg-ayre-50 group-hover:border-ayre-200 transition-colors flex-shrink-0">
                                                <Phone size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-heading font-bold text-stone-900 mb-1">Llámanos</h4>
                                                <div className="space-y-1">
                                                    <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`} className="block text-stone-600 leading-relaxed hover:text-ayre-600 transition-colors">
                                                        {SITE_CONFIG.contact.phone}
                                                    </a>
                                                    <a href={`tel:${SITE_CONFIG.contact.phone2.replace(/\s+/g, '')}`} className="block text-stone-600 leading-relaxed hover:text-ayre-600 transition-colors">
                                                        {SITE_CONFIG.contact.phone2}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </StaggerItem>

                                    {/* Email */}
                                    <StaggerItem>
                                        <div className="flex gap-4 group">
                                            <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-center justify-center text-ayre-500 group-hover:bg-ayre-50 group-hover:border-ayre-200 transition-colors flex-shrink-0">
                                                <Mail size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-heading font-bold text-stone-900 mb-1">Escríbenos</h4>
                                                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="block text-stone-600 leading-relaxed hover:text-ayre-600 transition-colors">
                                                    {SITE_CONFIG.contact.email}
                                                </a>
                                            </div>
                                        </div>
                                    </StaggerItem>

                                    {/* Horarios */}
                                    <StaggerItem>
                                        <div className="flex gap-4 group">
                                            <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-center justify-center text-ayre-500 group-hover:bg-ayre-50 group-hover:border-ayre-200 transition-colors flex-shrink-0">
                                                <Clock size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-heading font-bold text-stone-900 mb-1">Horarios de Atención</h4>
                                                <div className="space-y-1">
                                                    <p className="text-stone-600 leading-relaxed">{SITE_CONFIG.schedule.weekdays}</p>
                                                    <p className="text-stone-600 leading-relaxed">{SITE_CONFIG.schedule.weekends}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </StaggerItem>
                                </StaggerChildren>
                            </ScrollReveal>
                        </div>

                        {/* Columna Derecha: Formulario Transparente y Hermoso */}
                        <div className="lg:col-span-7 h-full">
                            <ScrollReveal preset="slideLeft" className="h-full">
                                <div className="h-full bg-white rounded-[3rem] p-2 md:p-3 shadow-soft-xl border border-stone-100">
                                    <ContactForm />
                                </div>
                            </ScrollReveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Mapa Embebido Opcional (Si deseas mostrarlo, se sugiere un iframe de google maps) ──────────────────────────────────────────────── */}
            <section className="w-full h-[500px] bg-stone-200 relative overflow-hidden">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.817478056586!2d-79.03458668273673!3d-8.106646545199997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ad3d9c7af5dd41%3A0xcfe81e64903332c0!2sTrujillo%2C%20Peru!5e0!3m2!1sen!2sus!4v1715456247963!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de Centro AYRE"
                    className="absolute inset-0 grayscale contrast-125 opacity-90 transition-all duration-700 hover:grayscale-0"
                />
            </section>
        </main>
    );
}

