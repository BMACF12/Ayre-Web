/**
 * constans.ts
 *
 * Configuración global del proyecto Centro AYRE.
 * Almacenar aquí rutas, enlaces, redes sociales, datos de contacto
 * e información estática que se reutiliza en varios componentes.
 */

export const SITE_CONFIG = {
    name: "Centro AYRE",
    description: "AYRE Centro de Desarrollo Integral es un espacio creado para acompañar el crecimiento físico, emocional y cognitivo de niños, jóvenes y adultos, con un enfoque humano, profesional y lleno de calidez.",
    quote: '"Pedir ayuda no es rendirse, es negarse a rendirse" 🫂✨',
    services_summary: "Psicología | Fisioterapia | Estimulación | Clases Dirigidas",
    url: "https://ayre.com", // TODO: Cambiar por dominio real final
    contact: {
        email: "contacto@centroayre.com", // Referencial
        phone: "098 330 8332",
        phone2: "096 875 5523",
        address: "Av Carlos Mantilla Oe7-177 y Miami",
        mapUrl: "https://maps.app.goo.gl/NieAMvw5T1pVhiWL8",
    },
    schedule: {
        weekdays: "Lunes a Viernes: 8:00 AM - 5:00 PM",
        weekends: "Sábados: 8:00 AM - 12:00 PM (O previa agenda)",
    },
    socials: {
        facebook: "https://www.facebook.com/profile.php?id=61583461901574&locale=es_LA",
        instagram: "https://www.instagram.com/centro.ayre?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
        tiktok: "https://www.tiktok.com/@centro.ayre?is_from_webapp=1&sender_device=pc",
    },
};

export const ROUTES = {
    HOME: "/",
    NOSOTROS: "/nosotros",
    SERVICIOS: "/servicios",
    PROGRAMAS: "/programas",
    EQUIPO: "/equipo",
    GALERIA: "/galeria",
    NOTICIAS: "/noticias",
    CONTACTO: "/contacto",
};
