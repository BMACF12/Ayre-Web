import { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { FadeIn, ScrollReveal, StaggerChildren, StaggerItem } from "@/components/animations";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Contacto y Reservas | Centro AYRE Quito",
    description: "Agenda tu cita en Centro AYRE Quito. Consulta sobre nuestros servicios de psicología, fisioterapia y estimulación temprana. Estamos listos para ayudarte.",
    openGraph: {
        title: "Agenda tu Evaluación | Centro AYRE Quito",
        description: "Contáctanos y descubre cómo nuestro equipo de especialistas puede acompañarte en el desarrollo integral de tu familia.",
        url: "/contacto",
    }
};

export default function ContactoPage() {
    return (
        <main className="min-h-screen bg-stone-50">
            {/* ─── Hero Section Contacto ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ayre-950 text-white">
                {/* Fondo limpio y uniforme sin cambios de tono */}

                <div className="container-ayre relative z-10 text-center max-w-4xl mx-auto">
                    <FadeIn>
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-ayre-200 text-sm font-semibold mb-6">
                            <Send size={18} aria-hidden="true" />
                            <span>Contacto</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-8 leading-tight text-white">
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
                                                <MapPin size={24} aria-hidden="true" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-heading font-bold text-stone-900 mb-1">Visítanos</h4>
                                                <p className="text-stone-600 leading-relaxed">
                                                    {SITE_CONFIG.contact.address}
                                                </p>
                                                <a href={SITE_CONFIG.contact.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-ayre-600 hover:text-ayre-700 mt-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 rounded-sm">
                                                    Ver en Google Maps
                                                </a>
                                            </div>
                                        </div>
                                    </StaggerItem>

                                    {/* Teléfonos */}
                                    <StaggerItem>
                                        <div className="flex gap-4 group">
                                            <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-center justify-center text-ayre-500 group-hover:bg-ayre-50 group-hover:border-ayre-200 transition-colors flex-shrink-0">
                                                <Phone size={24} aria-hidden="true" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-heading font-bold text-stone-900 mb-1">Llámanos</h4>
                                                <div className="space-y-1">
                                                    <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`} className="block text-stone-600 leading-relaxed hover:text-ayre-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 rounded-sm w-max">
                                                        {SITE_CONFIG.contact.phone}
                                                    </a>
                                                    <a href={`tel:${SITE_CONFIG.contact.phone2.replace(/\s+/g, '')}`} className="block text-stone-600 leading-relaxed hover:text-ayre-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 rounded-sm w-max">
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
                                                <Mail size={24} aria-hidden="true" />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-heading font-bold text-stone-900 mb-1">Escríbenos</h4>
                                                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="block text-stone-600 leading-relaxed hover:text-ayre-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 rounded-sm w-max">
                                                    {SITE_CONFIG.contact.email}
                                                </a>
                                            </div>
                                        </div>
                                    </StaggerItem>

                                    {/* Horarios */}
                                    <StaggerItem>
                                        <div className="flex gap-4 group">
                                            <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-center justify-center text-ayre-500 group-hover:bg-ayre-50 group-hover:border-ayre-200 transition-colors flex-shrink-0">
                                                <Clock size={24} aria-hidden="true" />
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

            {/* ─── Mapa Embebido Mejorado ──────────────────────────────────────────────── */}
            <section className="py-16 md:py-24 bg-transparent relative overflow-hidden">
                <div className="container-ayre relative z-10">
                    <ScrollReveal>
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <h2 className="text-3xl font-heading font-bold text-stone-900 mb-4">
                                Encuéntranos en <span className="text-ayre-600">nuestra sede</span>
                            </h2>
                            <p className="text-stone-600 text-lg">
                                Siéntete libre de visitarnos. Contamos con instalaciones diseñadas para brindarte la mayor comodidad y seguridad durante todo tu proceso.
                            </p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal preset="zoom">
                        <div className="relative w-full h-[500px] md:h-[600px] rounded-[2.5rem] overflow-hidden shadow-soft-xl border-[8px] border-stone-50 group bg-stone-100">
                            {/* Iframe del Mapa */}
                            <iframe
                                src="https://maps.google.com/maps?q=AYRE+Centro+de+Desarrollo+Integral,-0.0949028,-78.443514&t=&z=16&ie=UTF8&iwloc=&output=embed&hl=es"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación de Centro AYRE"
                                className="absolute inset-0 w-full h-full grayscale-[50%] contrast-100 transition-all duration-700 group-hover:grayscale-0"
                            />

                            {/* Tarjeta Flotante con la Dirección */}
                            <div className="absolute bottom-6 left-6 right-6 md:right-auto md:bottom-10 md:left-10 bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-lg border border-white/20 md:max-w-sm flex flex-col sm:flex-row items-start gap-4 transition-transform duration-500 hover:-translate-y-2">
                                <div className="w-12 h-12 bg-ayre-100 text-ayre-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-inner">
                                    <MapPin size={24} aria-hidden="true" />
                                </div>
                                <div className="flex-1 w-full">
                                    <h4 className="font-heading font-bold text-stone-900 text-lg mb-1">
                                        Nuestra Ubicación
                                    </h4>
                                    <p className="text-stone-600 text-sm leading-relaxed mb-4">
                                        AYRE Centro de Desarrollo Integral<br />(Av. Carlos Mantilla)
                                    </p>
                                    <a
                                        href="https://maps.app.goo.gl/WjGySUfYh59JvRjD8"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 bg-ayre-500 text-white rounded-full text-sm font-semibold hover:bg-ayre-600 shadow-soft hover:shadow-glow-green hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-600 focus-visible:ring-offset-2"
                                    >
                                        Abrir en Maps <ArrowRight size={16} aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}

