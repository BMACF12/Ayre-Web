import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Calendar, Sparkles } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/lib/data/servicios";
import { ROUTES } from "@/lib/constants";
import { FadeIn, ScrollReveal } from "@/components/animations";

interface Props {
    params: { slug: string };
}

// Genera rutas estáticas para todos los servicios existentes
export function generateStaticParams() {
    return SERVICES.map((service) => ({
        slug: service.slug,
    }));
}

// Genera SEO dinámico basado en el servicio
export function generateMetadata({ params }: Props): Metadata {
    const service = getServiceBySlug(params.slug);

    if (!service) {
        return {
            title: "Servicio no encontrado | Centro AYRE",
        };
    }

    return {
        title: `${service.title} Infantil y Adultos en Quito | Centro AYRE`,
        description: `${service.shortDescription} Agenda tu cita presencial en nuestras instalaciones en Quito.`,
        openGraph: {
            title: `${service.title} en Quito | Centro AYRE`,
            description: service.shortDescription,
            url: `/servicios/${service.slug}`,
            images: [
                {
                    url: service.image,
                    width: 800,
                    height: 600,
                    alt: `Terapia de ${service.title} en Centro AYRE Quito`,
                }
            ]
        }
    };
}

export default function ServiceDetailPage({ params }: Props) {
    const service = getServiceBySlug(params.slug);

    // Si alguien intenta acceder a una URL que no existe
    if (!service) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-stone-50 pb-20">
            {/* ─── Hero Section ────────────────────────────────────────────── */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-ayre-950 text-white">
                {/* Decoraciones de fondo */}
                <div className="absolute top-0 right-0 w-full h-[500px] bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.15),transparent_50%)] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.1),transparent_50%)] pointer-events-none" />

                <div className="container-ayre relative z-10">
                    <Link
                        href={ROUTES.SERVICIOS}
                        className="inline-flex items-center text-sm font-semibold text-ayre-200 hover:text-white transition-colors mb-8 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md px-2 py-1 -ml-2"
                    >
                        <ArrowLeft size={16} className="mr-2 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                        Volver al Catálogo
                    </Link>

                    <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center">
                        <div>
                            <FadeIn>
                                <div className="inline-flex flex-wrap gap-2 mb-6">
                                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-ayre-100 backdrop-blur-md border border-white/20">
                                        {service.category}
                                    </span>
                                    {service.badge && (
                                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-gold-500/20 text-gold-300 backdrop-blur-md border border-gold-500/30">
                                            {service.badge}
                                        </span>
                                    )}
                                </div>
                                <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold mb-6 leading-tight text-balance">
                                    {service.title}
                                </h1>
                                <p className="text-lg md:text-2xl text-ayre-100/90 leading-relaxed mb-8 text-pretty">
                                    {service.shortDescription}
                                </p>

                                <div className="flex flex-wrap gap-4">
                                    <Link
                                        href={ROUTES.CONTACTO}
                                        className="inline-flex items-center justify-center px-8 py-4 bg-white text-ayre-900 rounded-full font-heading font-bold hover:bg-gold-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-gold-500/20 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-100"
                                    >
                                        Agendar Consulta
                                        <Calendar size={18} className="ml-2" aria-hidden="true" />
                                    </Link>
                                </div>
                            </FadeIn>
                        </div>

                        <FadeIn delay={0.2} className="mt-12 lg:mt-0">
                            <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] lg:aspect-square bg-white/5 border border-white/10 shadow-2xl backdrop-blur-sm">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover mix-blend-overlay opacity-80"
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-ayre-950/80 via-transparent to-transparent" />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* ─── Contenido Principal ─────────────────────────────────────── */}
            <section className="section bg-stone-50">
                <div className="container-ayre">
                    <div className="grid lg:grid-cols-[2fr_1fr] gap-16 lg:gap-24">

                        {/* Columna Izquierda: Detalles */}
                        <div className="space-y-16">
                            {/* Descripción Larga */}
                            <ScrollReveal>
                                <h2 className="text-3xl font-heading font-bold text-stone-900 mb-6 flex items-center gap-3">
                                    <Sparkles className="text-gold-500" size={28} aria-hidden="true" />
                                    ¿De qué trata este servicio?
                                </h2>
                                <p className="text-lg text-stone-600 leading-relaxed">
                                    {service.fullDescription}
                                </p>
                            </ScrollReveal>

                            {/* Detalles / Ramas del Servicio */}
                            <ScrollReveal>
                                <h3 className="text-2xl font-heading font-bold text-stone-900 mb-8 border-b pb-4">
                                    Enfoques y Especialidades
                                </h3>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    {service.details.map((detail, index) => (
                                        <div key={index} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
                                            <h4 className="text-xl font-heading font-bold text-ayre-700 mb-3">
                                                {detail.title}
                                            </h4>
                                            <p className="text-stone-600 leading-relaxed text-sm">
                                                {detail.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </ScrollReveal>
                        </div>

                        {/* Columna Derecha: Sidebar (Beneficios y Audiencia) */}
                        <div className="space-y-10">
                            <ScrollReveal preset="slideLeft">
                                <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-soft sticky top-32">
                                    <h3 className="text-xl font-heading font-bold text-stone-900 mb-6">
                                        Beneficios Principales
                                    </h3>
                                    <ul className="space-y-4">
                                        {service.benefits.map((benefit, index) => (
                                            <li key={index} className="flex gap-3 text-stone-600">
                                                <CheckCircle2 className="text-ayre-500 shrink-0 mt-0.5" size={20} aria-hidden="true" />
                                                <span className="leading-snug">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <hr className="my-8 border-stone-200" />

                                    <div className="space-y-4">
                                        <h4 className="font-bold text-stone-900 flex items-center gap-2">
                                            Especialmente diseñado para:
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {service.recommendedFor?.map((target, idx) => (
                                                <span
                                                    key={idx}
                                                    className="text-xs font-semibold text-ayre-700 bg-ayre-50 border border-ayre-100 px-3 py-1.5 rounded-full"
                                                >
                                                    {target}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-stone-100 flex justify-center">
                                        <Link
                                            href={ROUTES.CONTACTO}
                                            className="w-full inline-flex justify-center items-center px-6 py-3 bg-ayre-600 text-white rounded-xl font-semibold hover:bg-ayre-700 hover:shadow-glow transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 focus-visible:ring-offset-2"
                                        >
                                            Consultar Disponibilidad
                                        </Link>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}
