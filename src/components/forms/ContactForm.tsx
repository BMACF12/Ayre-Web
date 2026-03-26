"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Loader2, CheckCircle2, AlertCircle, User, Mail, Phone, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
    name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres" }),
    email: z.string().email({ message: "Por favor ingresa un correo electrónico válido" }),
    phone: z.string().min(9, { message: "Por favor ingresa un número de teléfono válido" }).max(15, { message: "El número es muy largo" }),
    service: z.string().min(1, { message: "Por favor selecciona un servicio de interés" }),
    message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isValid },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        mode: "onBlur",
    });

    const onSubmit = async (data: ContactFormValues) => {
        setIsSubmitting(true);
        // Simular llamada a API
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setIsSubmitting(false);
        setIsSuccess(true);
        toast.success("¡Mensaje enviado con éxito!", {
            description: "Nos comunicaremos contigo lo más pronto posible.",
        });

        reset();

        // Reset success state after 5 seconds to allow another message
        setTimeout(() => setIsSuccess(false), 5000);
    };

    return (
        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-soft-xl border border-stone-100 relative overflow-hidden h-full">
            {/* Elemento de fondo decorativo sutil dentro del formulario */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-ayre-50 rounded-bl-full -z-0 opacity-50" />

            <div className="relative z-10">
                <AnimatePresence mode="wait">
                    {isSuccess ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center justify-center text-center py-12 h-full min-h-[400px]"
                        >
                            <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-6 shadow-glow-green animate-pulse-soft">
                                <CheckCircle2 size={40} />
                            </div>
                            <h3 className="text-3xl font-heading font-bold text-stone-900 mb-4">¡Gracias por contactarnos!</h3>
                            <p className="text-stone-600 text-lg max-w-sm mx-auto">
                                Hemos recibido tu mensaje correctamente. Nuestro equipo revisará tu solicitud y se pondrá en contacto pronto.
                            </p>
                            <button
                                onClick={() => setIsSuccess(false)}
                                className="mt-8 text-ayre-600 font-semibold hover:text-ayre-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-500 rounded-md px-4 py-2"
                            >
                                Enviar otro mensaje
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="mb-8">
                                <h3 className="text-2xl font-heading font-bold text-stone-900 mb-2">Déjanos tu mensaje</h3>
                                <p className="text-stone-500">Completa el formulario y daremos el primer paso juntos.</p>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                {/* Nombre */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-2">Nombre Completo</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <User size={18} className="text-stone-400" />
                                        </div>
                                        <input
                                            id="name"
                                            type="text"
                                            className={cn(
                                                "w-full rounded-xl border bg-stone-50/50 pl-11 pr-4 py-3.5 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-ayre-500 focus:bg-white transition-all shadow-sm",
                                                errors.name ? "border-red-300 focus:ring-red-400 focus:border-red-400" : "border-stone-200"
                                            )}
                                            placeholder="Ej. María Pérez"
                                            {...register("name")}
                                        />
                                    </div>
                                    <AnimatePresence>
                                        {errors.name && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="text-red-500 text-sm mt-1.5 flex items-center gap-1"
                                            >
                                                <AlertCircle size={14} /> {errors.name.message}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Filas 2: Email y Teléfono */}
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-semibold text-stone-700 mb-2">Teléfono / WhatsApp</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Phone size={18} className="text-stone-400" />
                                            </div>
                                            <input
                                                id="phone"
                                                type="tel"
                                                className={cn(
                                                    "w-full rounded-xl border bg-stone-50/50 pl-11 pr-4 py-3.5 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-ayre-500 focus:bg-white transition-all shadow-sm",
                                                    errors.phone ? "border-red-300 focus:ring-red-400 focus:border-red-400" : "border-stone-200"
                                                )}
                                                placeholder="099 XXX XXXX"
                                                {...register("phone")}
                                            />
                                        </div>
                                        <AnimatePresence>
                                            {errors.phone && (
                                                <motion.p
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="text-red-500 text-sm mt-1.5 flex items-center gap-1"
                                                >
                                                    <AlertCircle size={14} /> {errors.phone.message}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-2">Correo Electrónico</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Mail size={18} className="text-stone-400" />
                                            </div>
                                            <input
                                                id="email"
                                                type="email"
                                                className={cn(
                                                    "w-full rounded-xl border bg-stone-50/50 pl-11 pr-4 py-3.5 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-ayre-500 focus:bg-white transition-all shadow-sm",
                                                    errors.email ? "border-red-300 focus:ring-red-400 focus:border-red-400" : "border-stone-200"
                                                )}
                                                placeholder="tu@correo.com"
                                                {...register("email")}
                                            />
                                        </div>
                                        <AnimatePresence>
                                            {errors.email && (
                                                <motion.p
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: "auto" }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="text-red-500 text-sm mt-1.5 flex items-center gap-1"
                                                >
                                                    <AlertCircle size={14} /> {errors.email.message}
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>

                                {/* Servicio */}
                                <div>
                                    <label htmlFor="service" className="block text-sm font-semibold text-stone-700 mb-2">Servicio de Interés</label>
                                    <div className="relative">
                                        <select
                                            id="service"
                                            className={cn(
                                                "w-full rounded-xl border bg-stone-50/50 px-4 py-3.5 text-stone-900 focus:outline-none focus:ring-2 focus:ring-ayre-500 focus:bg-white transition-all shadow-sm appearance-none",
                                                errors.service ? "border-red-300 focus:ring-red-400" : "border-stone-200",
                                                !errors.service && "hover:border-stone-300"
                                            )}
                                            {...register("service")}
                                        >
                                            <option value="">Selecciona una opción...</option>
                                            <option value="psicologia">Psicología</option>
                                            <option value="fisioterapia">Fisioterapia</option>
                                            <option value="estimulacion">Estimulación</option>
                                            <option value="clases">Clases Dirigidas</option>
                                            <option value="otro">Otro / Consulta General</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                            <svg className="h-5 w-5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                    <AnimatePresence>
                                        {errors.service && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="text-red-500 text-sm mt-1.5 flex items-center gap-1"
                                            >
                                                <AlertCircle size={14} /> {errors.service.message}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Mensaje */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-stone-700 mb-2">Tu Mensaje</label>
                                    <div className="relative">
                                        <div className="absolute top-4 left-4 flex pointer-events-none">
                                            <MessageSquare size={18} className="text-stone-400" />
                                        </div>
                                        <textarea
                                            id="message"
                                            rows={4}
                                            className={cn(
                                                "w-full rounded-xl border bg-stone-50/50 pl-11 pr-4 py-3.5 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-ayre-500 focus:bg-white transition-all shadow-sm resize-y",
                                                errors.message ? "border-red-300 focus:ring-red-400 focus:border-red-400" : "border-stone-200"
                                            )}
                                            placeholder="Cuéntanos cómo podemos ayudarte..."
                                            {...register("message")}
                                        />
                                    </div>
                                    <AnimatePresence>
                                        {errors.message && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="text-red-500 text-sm mt-1.5 flex items-center gap-1"
                                            >
                                                <AlertCircle size={14} /> {errors.message.message}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-heading font-bold text-white transition-all duration-300 shadow-soft disable:cursor-not-allowed group relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-600 focus-visible:ring-offset-2"
                                    style={{
                                        background: "linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)",
                                    }}
                                >
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />

                                    <span className="relative z-10 flex items-center gap-2">
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 size={20} className="animate-spin" />
                                                Enviando mensaje...
                                            </>
                                        ) : (
                                            <>
                                                Enviar Mensaje
                                                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                            </>
                                        )}
                                    </span>
                                </button>
                                <p className="text-xs text-center text-stone-400 mt-4">
                                    Tus datos están protegidos. No enviaremos spam.
                                </p>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default ContactForm;
