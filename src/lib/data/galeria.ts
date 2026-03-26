import { GaleriaItem } from "../types";

export const GALERIA: GaleriaItem[] = [
    {
        id: "recepcion-ayre",
        imageUrl: "/images/galeria_img1.png",
        category: "Instalaciones",
        title: "Nuestra Área de Recepción",
        description: "Un ambiente cálido, relajante y seguro desde el primer paso. Nos importa que tanto niños como adultos se sientan como en casa antes de iniciar sus sesiones.",
        altText: "Sala de recepción iluminada y moderna en Centro Ayre"
    },
    {
        id: "gimnasio-fisioterapia",
        imageUrl: "/images/galeria_img2.png",
        category: "Instalaciones",
        title: "Gimnasio de Fisioterapia y Rehabilitación",
        description: "Equipamiento de última generación adaptado para una recuperación motriz eficaz, tanto para atletas como para adultos mayores.",
        altText: "Amplio gimnasio de fisioterapia con balones de pilates y equipos de estiramiento"
    },
    {
        id: "terapia-infantil-juego",
        imageUrl: "/images/galeria_img3.png",
        category: "Terapias",
        title: "Sesión de Psicología Infantil",
        description: "A través del juego simbólico y actividades creativas, trabajamos las emociones y conductos de los más pequeños sin que lo sientan como un análisis clínico.",
        altText: "Niña jugando con bloques de madera junto a terapeuta",
        date: "Septiembre 2024"
    },
    {
        id: "estimulacion-temprana-sesion",
        imageUrl: "/images/galeria_img4.png",
        category: "Terapias",
        title: "Estimulación Sensorial Temprana",
        description: "Trabajando texturas y reflejos primarios. Estas intervenciones tempranas asientan las bases del neurodesarrollo en los primeros años cruciales de vida.",
        altText: "Bebé interactuando con juguetes sensoriales coloridos"
    },
    {
        id: "club-tareas",
        imageUrl: "/images/galeria_img5.png",
        category: "Programas",
        title: "Club de Tareas y Hábitos de Estudio",
        description: "Acompañamiento psicopedagógico donde los niños estructuran sus tardes académicas y ganan autonomía.",
        altText: "Niños concentrados haciendo deberes en una mesa grupal luminosa"
    },
    {
        id: "rehabilitacion-deportiva",
        imageUrl: "/images/galeria_img6.png",
        category: "Terapias",
        title: "Terapia Manual y Deportivo",
        description: "Nuestros fisioterapeutas aplican técnicas avanzadas de liberación miofascial y fortalecimiento para retorno seguro a la competición.",
        altText: "Fisioterapeuta aplicando técnica manual deportiva"
    },
    {
        id: "taller-padres",
        imageUrl: "/images/galeria_img7.png",
        category: "Eventos",
        title: "Escuela Integral para Padres",
        description: "Charlas y convivencias bimestrales. Construyendo tribu y sumando conocimiento para una crianza más respetuosa en la era digital.",
        altText: "Padres conversando relajadamente durante un taller formativo",
        date: "Octubre 2024"
    },
    {
        id: "sala-neuro",
        imageUrl: "/images/galeria_img8.png",
        category: "Instalaciones",
        title: "Consultorio de Psicología y Neuropsicología",
        description: "Espacios insonorizados y libres de distractores para facilitar la atención, evaluaciones neuropsicológicas y la escucha activa.",
        altText: "Consultorio clásico de psicología con dos sillones cómodos frente a frente"
    },
    {
        id: "hidroterapia",
        imageUrl: "/images/galeria_img9.png",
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
