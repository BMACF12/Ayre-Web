/**
 * types.ts
 *
 * Interfaces compartidas en toda la aplicación (Capa 3).
 * Estos tipos aseguran la consistencia entre los datos (src/lib/data) y la UI.
 */

// ─── Tipo Genérico para SEO Metadata ──────────────────────────────
export interface PageSEO {
    title: string;
    description: string;
    keywords?: string[];
}

// ─── Servicios ───────────────────────────────────────────────────
export interface ServiceDetail {
    title: string;
    description: string;
}

export interface Servicio {
    id: string;
    slug: string;
    title: string;
    category: string;
    shortDescription: string;
    fullDescription: string;
    iconName: string;
    benefits: string[];
    details: ServiceDetail[];
    colorClass: string;
    bgClass: string;
    image: string;
    isFeatured: boolean;
    badge?: string;
    recommendedFor?: string[];
}

// ─── Programas ───────────────────────────────────────────────────
export interface Programa {
    id: string;
    slug: string;
    name: string;
    area: string;          // Psicología, Fisioterapia, etc.
    ageGroup: "Niños" | "Adolescentes" | "Adultos" | "Todos";
    modality: "Presencial" | "Virtual" | "Híbrido";
    shortDescription: string;
    fullDescription: string;

    // Metadata específica de programas grupales / talleres
    startDate?: string;    // Ej: "15 de Mayo, 2024"
    schedule?: string;     // Ej: "Sábados de 10:00 a 12:00"
    duration?: string;     // Ej: "6 semanas"
    spots?: number;        // Cantidad de cupos (Ej: 15)
    price?: string;        // Opcional, o "Contactar para precio"

    instructors?: string[]; // IDs o nombres del equipo que lo dirige
    benefits?: string[];
    image?: string;
    isActive: boolean;     // Para ocultar programas que ya no aplican este mes
}

// ─── Equipo ──────────────────────────────────────────────────────
export interface MiembroEquipo {
    id: string;
    name: string;
    role: string;
    specialty: string;
    photoUrl: string;
    bio: string;
}

// ─── Noticias / Blog ─────────────────────────────────────────────
export interface Noticia {
    id: string;
    slug: string;
    title: string;
    date: string; // ISO 8601 u otro formato normalizado
    content: string;
    coverImage: string;
    author?: string;
}

// ─── Testimonios ─────────────────────────────────────────────────
export interface Testimonio {
    id: string;
    name: string;
    role?: string;
    quote: string;
    rating?: number; // 1-5
}

// ─── Galería ─────────────────────────────────────────────────────
export interface GaleriaItem {
    id: string;
    imageUrl: string;
    category: string;
    altText: string;
}
