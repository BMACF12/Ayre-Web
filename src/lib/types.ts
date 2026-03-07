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
    name: string;
    area: string;
    ageGroup: "Niños" | "Adolescentes" | "Adultos" | "Todos";
    modality: "Presencial" | "Virtual" | "Híbrido";
    description: string;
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
