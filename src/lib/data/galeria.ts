import { GaleriaItem } from "../types";

export const GALERIA: GaleriaItem[] = [
    {
        id: "recepcion-ayre",
        imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop",
        category: "Instalaciones",
        title: "Nuestra Área de Recepción",
        description: "Un ambiente cálido, relajante y seguro desde el primer paso. Nos importa que tanto niños como adultos se sientan como en casa antes de iniciar sus sesiones.",
        altText: "Sala de recepción iluminada y moderna en Centro Ayre"
    },
    {
        id: "gimnasio-fisioterapia",
        imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
        category: "Instalaciones",
        title: "Gimnasio de Fisioterapia y Rehabilitación",
        description: "Equipamiento de última generación adaptado para una recuperación motriz eficaz, tanto para atletas como para adultos mayores.",
        altText: "Amplio gimnasio de fisioterapia con balones de pilates y equipos de estiramiento"
    },
    {
        id: "terapia-infantil-juego",
        imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop",
        category: "Terapias",
        title: "Sesión de Psicología Infantil",
        description: "A través del juego simbólico y actividades creativas, trabajamos las emociones y conductos de los más pequeños sin que lo sientan como un análisis clínico.",
        altText: "Niña jugando con bloques de madera junto a terapeuta",
        date: "Septiembre 2024"
    },
    {
        id: "estimulacion-temprana-sesion",
        imageUrl: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1200&auto=format&fit=crop",
        category: "Terapias",
        title: "Estimulación Sensorial Temprana",
        description: "Trabajando texturas y reflejos primarios. Estas intervenciones tempranas asientan las bases del neurodesarrollo en los primeros años cruciales de vida.",
        altText: "Bebé interactuando con juguetes sensoriales coloridos"
    },
    {
        id: "club-tareas",
        imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
        category: "Programas",
        title: "Club de Tareas y Hábitos de Estudio",
        description: "Acompañamiento psicopedagógico donde los niños estructuran sus tardes académicas y ganan autonomía.",
        altText: "Niños concentrados haciendo deberes en una mesa grupal luminosa"
    },
    {
        id: "rehabilitacion-deportiva",
        imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop",
        category: "Terapias",
        title: "Terapia Manual y Deportivo",
        description: "Nuestros fisioterapeutas aplican técnicas avanzadas de liberación miofascial y fortalecimiento para retorno seguro a la competición.",
        altText: "Fisioterapeuta aplicando técnica manual deportiva"
    },
    {
        id: "taller-padres",
        imageUrl: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?q=80&w=1200&auto=format&fit=crop",
        category: "Eventos",
        title: "Escuela Integral para Padres",
        description: "Charlas y convivencias bimestrales. Construyendo tribu y sumando conocimiento para una crianza más respetuosa en la era digital.",
        altText: "Padres conversando relajadamente durante un taller formativo",
        date: "Octubre 2024"
    },
    {
        id: "sala-neuro",
        imageUrl: "https://images.unsplash.com/photo-1616499615673-06ccaae3c69c?q=80&w=1200&auto=format&fit=crop",
        category: "Instalaciones",
        title: "Consultorio de Psicología y Neuropsicología",
        description: "Espacios insonorizados y libres de distractores para facilitar la atención, evaluaciones neuropsicológicas y la escucha activa.",
        altText: "Consultorio clásico de psicología con dos sillones cómodos frente a frente"
    },
    {
        id: "hidroterapia",
        imageUrl: "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?q=80&w=1200&auto=format&fit=crop",
        category: "Programas",
        title: "Sesiones de Terapia Acuática",
        description: "La gravedad cero en el agua permite rehabilitar lesiones severas sin impacto en la articulación y con total fluidez.",
        altText: "Persona flotando y realizando estiramientos guiados en la piscina terapéutica"
    }
];

/**
 * Retorna todos los ítems de la galería organizados.
 */
export function getAllGalleryItems(): GaleriaItem[] {
    return GALERIA;
}

/**
 * Retorna las categorías únicas disponibles en la galería actual
 */
export function getGalleryCategories(): string[] {
    const defaultCategories: ("Instalaciones" | "Terapias" | "Eventos" | "Programas")[] = ["Instalaciones", "Terapias", "Eventos", "Programas"];

    // Obtenemos qué categorías tienen al menos una imagen real en nuestros datos
    const activeCategories = Array.from(new Set(GALERIA.map(item => item.category)));

    // Devolvemos la intersección para asegurar el tipado
    return defaultCategories.filter(cat => activeCategories.includes(cat));
}
