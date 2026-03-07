"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, HeartPulse, Brain, Baby, Sparkles, BookOpen } from "lucide-react";
import { StaggerChildren, StaggerItem, FadeIn } from "@/components/animations";
import { ROUTES } from "@/lib/constants";

export function HeroSection() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-32 lg:pt-40 pb-16">
            {/* Background Decoración */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-ayre-200/40 blur-[120px] mix-blend-multiply" />
                <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] rounded-full bg-gold-200/30 blur-[100px] mix-blend-multiply" />
                <div className="absolute bottom-0 right-[20%] w-[60%] h-[30%] bg-gradient-to-t from-stone-50 to-transparent" />
            </div>

            <div className="container-ayre relative z-10 grid lg:grid-cols-2 gap-12 items-center">

                {/* Texto y Llamados a la Acción */}
                <StaggerChildren className="max-w-2xl">
                    <StaggerItem>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ayre-50 border border-ayre-100 text-ayre-700 text-sm font-semibold mb-6 shadow-sm">
                            <Sparkles size={16} className="text-gold-500" />
                            <span>Desarrollo Integral para Todas las Edades</span>
                        </div>
                    </StaggerItem>

                    <StaggerItem>
                        <h1 className="text-display-md md:text-display-lg lg:text-display-xl font-heading font-bold text-stone-900 leading-[1.1] tracking-tight mb-6">
                            El bienestar que mereces, con {" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ayre-500 to-ayre-700">
                                calidez humana.
                            </span>
                        </h1>
                    </StaggerItem>

                    <StaggerItem>
                        <p className="text-lg md:text-xl text-stone-600 mb-8 leading-relaxed max-w-xl">
                            Acompañamos tu crecimiento físico, emocional y cognitivo.
                            Un equipo multidisciplinario experto en <strong>Psicología, Fisioterapia, Estimulación y Clases Dirigidas</strong> listo para ayudarte a alcanzar tu mejor versión.
                        </p>
                    </StaggerItem>

                    <StaggerItem>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href={ROUTES.CONTACTO}
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-ayre-500 text-white rounded-full font-semibold hover:bg-ayre-600 transition-all shadow-glow-green hover:shadow-none hover:-translate-y-0.5 duration-300"
                            >
                                Agendar Cita
                                <ArrowRight size={18} />
                            </Link>
                            <Link
                                href={ROUTES.SERVICIOS}
                                className="inline-flex items-center justify-center px-8 py-4 bg-white text-stone-800 rounded-full font-semibold border border-stone-200 hover:border-ayre-300 hover:bg-ayre-50 transition-colors duration-300"
                            >
                                Conocer Servicios
                            </Link>
                        </div>
                    </StaggerItem>

                    {/* Features Rápidas */}
                    <StaggerItem>
                        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-stone-500 border-t border-stone-200 pt-6">
                            <div className="flex items-center gap-2">
                                <Brain size={18} className="text-ayre-500" />
                                <span>Psicología</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <HeartPulse size={18} className="text-ayre-500" />
                                <span>Fisioterapia</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Baby size={18} className="text-ayre-500" />
                                <span>Estimulación</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <BookOpen size={18} className="text-ayre-500" />
                                <span>Clases Dirigidas</span>
                            </div>
                        </div>
                    </StaggerItem>
                </StaggerChildren>

                {/* Imagen del Hero con decoraciones glassmorphism */}
                <FadeIn delay={0.4} duration={0.8} className="relative hidden lg:block">
                    <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-soft-xl border-[8px] border-white z-10 bg-stone-100 flex items-center justify-center">
                        {/* 
                          Por el momento, dejamos un placeholder visual súper elegante. 
                          El usuario podrá cambiar esta imagen en el futuro poniendo su foto en public/images/hero-home.jpg y descomentando la etiqueta Image.
                        */}
                        <div className="absolute inset-0 bg-gradient-ayre-light opacity-60"></div>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-ayre-800/30 p-8 text-center">
                            <HeartPulse size={80} className="mb-4 opacity-50" />
                            <p className="font-heading font-bold text-2xl">Imagen del Centro o Terapia</p>
                            <p className="text-sm mt-2 opacity-80">(Reemplazar en el futuro con foto real)</p>
                        </div>
                        {/* 
                        <Image 
                            src="/images/hero-home.jpg"
                            alt="Pacientes en terapia Centro Ayre"
                            fill
                            className="object-cover"
                            priority
                        /> 
                        */}
                    </div>

                    {/* Tarjeta Glassmórfica Decorativa Pequeña */}
                    <div className="absolute -bottom-8 -left-8 z-20 bg-white/80 backdrop-blur-xl border border-white p-6 rounded-3xl shadow-soft flex items-center gap-4 animate-float">
                        <div className="w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center text-gold-600">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-stone-900">Atención Personalizada</p>
                            <p className="text-xs text-stone-500">Profesionales altamente capacitados</p>
                        </div>
                    </div>
                </FadeIn>

            </div>
        </section>
    );
}

export default HeroSection;
