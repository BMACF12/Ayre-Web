import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE_CONFIG, ROUTES } from "@/lib/constants";

// Ícono SVG personalizado para TikTok ya que Lucide no lo tiene por defecto de forma estándar simple a veces
const TikTokIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24" height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
);

export function Footer() {
    return (
        <footer className="bg-stone-900 text-stone-300 pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
            {/* Gradiente sutil de fondo */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-ayre-500/50 to-transparent"></div>

            <div className="container-ayre mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">

                    {/* 1. Acerca de */}
                    <div className="space-y-4">
                        <h3 className="text-white text-xl font-heading font-semibold">
                            {SITE_CONFIG.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-stone-400">
                            {SITE_CONFIG.description}
                        </p>
                        <p className="text-sm italic font-medium text-ayre-300">
                            {SITE_CONFIG.quote}
                        </p>
                        <p className="text-xs font-semibold text-stone-500 tracking-wider">
                            {SITE_CONFIG.services_summary}
                        </p>
                    </div>

                    {/* 2. Enlaces Rápidos */}
                    <div className="space-y-4">
                        <h4 className="text-white font-heading font-medium tracking-wide">Navegación</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href={ROUTES.HOME} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">Inicio</Link></li>
                            <li><Link href={ROUTES.NOSOTROS} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">Nosotros</Link></li>
                            <li><Link href={ROUTES.SERVICIOS} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">Servicios</Link></li>
                            <li><Link href={ROUTES.EQUIPO} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">Nuestro Equipo</Link></li>
                            <li><Link href={ROUTES.GALERIA} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">Galería</Link></li>
                            <li><Link href={ROUTES.CONTACTO} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">Contacto</Link></li>
                        </ul>
                    </div>

                    {/* 3. Contacto & Horarios */}
                    <div className="space-y-4">
                        <h4 className="text-white font-heading font-medium tracking-wide">Contáctanos</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-ayre-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <a href={SITE_CONFIG.contact.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">
                                    {SITE_CONFIG.contact.address}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-ayre-400 shrink-0" aria-hidden="true" />
                                <div>
                                    <a href={`https://wa.me/593${SITE_CONFIG.contact.phone.replace(/\s+/g, '').substring(1)}`} target="_blank" rel="noopener noreferrer" className="block hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">
                                        {SITE_CONFIG.contact.phone}
                                    </a>
                                    <a href={`https://wa.me/593${SITE_CONFIG.contact.phone2.replace(/\s+/g, '').substring(1)}`} target="_blank" rel="noopener noreferrer" className="block hover:text-white transition-colors mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">
                                        {SITE_CONFIG.contact.phone2}
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-ayre-400 shrink-0" aria-hidden="true" />
                                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded-sm px-1 -ml-1">
                                    {SITE_CONFIG.contact.email}
                                </a>
                            </li>
                            <li className="flex items-start gap-3 pt-2">
                                <Clock size={18} className="text-ayre-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="text-xs space-y-1">
                                    <p>{SITE_CONFIG.schedule.weekdays}</p>
                                    <p>{SITE_CONFIG.schedule.weekends}</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* 4. Redes Sociales */}
                    <div className="space-y-4">
                        <h4 className="text-white font-heading font-medium tracking-wide">Síguenos</h4>
                        <div className="flex items-center gap-4">
                            <a href={SITE_CONFIG.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Visitar nuestro perfil de Instagram" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-ayre-500 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 group">
                                <Instagram size={20} aria-hidden="true" className="group-hover:scale-110 transition-transform" />
                            </a>
                            <a href={SITE_CONFIG.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Visitar nuestra página de Facebook" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-ayre-500 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 group">
                                <Facebook size={20} aria-hidden="true" className="group-hover:scale-110 transition-transform" />
                            </a>
                            <a href={SITE_CONFIG.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label="Visitar nuestro perfil de TikTok" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-ayre-500 hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ayre-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 group">
                                <TikTokIcon className="w-5 h-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-white/5 text-center text-xs text-stone-500 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Todos los derechos reservados.</p>
                    <p>Desarrollado con ♥ para el bienestar integral.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
