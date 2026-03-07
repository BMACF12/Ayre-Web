import { Programa } from "../types";

export const PROGRAMAS: Programa[] = [
    {
        id: "estimulacion-temprana-integral",
        slug: "estimulacion-temprana-integral",
        name: "Ciclo de Estimulación Temprana Integral",
        area: "Desarrollo Sensoriomotor",
        ageGroup: "Niños",
        modality: "Presencial",
        shortDescription: "Fomentamos el desarrollo cognitivo, motriz y socioemocional a través de circuitos motores.",
        fullDescription: "Diseñado para bebés y niños pequeños, este programa fomenta el desarrollo cognitivo, motriz y socioemocional a través de actividades lúdicas, circuitos motores y estimulación sensorial en un ambiente seguro y adaptado a cada etapa de crecimiento. Trabajamos en pequeños grupos para asegurar atención personalizada.",
        startDate: "5 de Agosto, 2024",
        schedule: "Sábados 09:00 a 10:30",
        duration: "8 semanas",
        spots: 8,
        price: "Consultar",
        instructors: ["Lic. Andrea Pazmiño"],
        benefits: ["Mejora psicomotriz", "Vínculo social primario", "Tolerancia a texturas"],
        isActive: true
    },
    {
        id: "habilidades-sociales-teens",
        slug: "habilidades-sociales-teens",
        name: "Taller: Habilidades Sociales y Autoestima",
        area: "Psicología y Bienestar Emocional",
        ageGroup: "Adolescentes",
        modality: "Híbrido",
        shortDescription: "Aprende a gestionar emociones y comunicarte asertivamente en un grupo seguro.",
        fullDescription: "Un espacio terapéutico y de apoyo donde los jóvenes aprenden a gestionar sus emociones, comunicarse asertivamente, construir autoestima y resolver conflictos mediante dinámicas grupales y sesiones de orientación individual. Se abordan temas como ansiedad social y presión de grupo.",
        startDate: "12 de Agosto, 2024",
        schedule: "Viernes 16:00 a 18:00",
        duration: "10 semanas",
        spots: 12,
        price: "$80 / mensual",
        instructors: ["Psic. Martín Lomas", "Psic. Valeria Endara"],
        benefits: ["Comunicación asertiva", "Manejo de ansiedad", "Resolución de conflictos"],
        isActive: true
    },
    {
        id: "rehabilitacion-post-operatoria",
        slug: "rehabilitacion-post-operatoria-intensiva",
        name: "Programa Intensivo de Rehabilitación Física",
        area: "Fisioterapia y Recuperación",
        ageGroup: "Adultos",
        modality: "Presencial",
        shortDescription: "Recupera tu movilidad funcional tras lesiones traumáticas con este intensivo.",
        fullDescription: "Plan de fisioterapia grupal semi-personalizada destinada a acelerar la movilidad funcional tras lesiones o períodos largos de inmovilidad. Combina terapia manual, fortalecimiento localizado, y reeducación postural para una recuperación segura. Usamos equipos especializados y monitoreo constante.",
        schedule: "Mar y Jue, 18:00 a 19:30",
        duration: "Mes a mes",
        spots: 10,
        price: "Desde $120 / mensual",
        instructors: ["Ft. Diego Mora"],
        benefits: ["Recuperación acelerada", "Fortalecimiento articular", "Flexibilidad"],
        isActive: true
    },
    {
        id: "refuerzo-academico-personalizado",
        slug: "habitos-estudio-ninos",
        name: "Club de Tareas y Hábitos de Estudio",
        area: "Educación y Apoyo Escolar",
        ageGroup: "Niños",
        modality: "Presencial",
        shortDescription: "Acompañamiento psicopedagógico para mejorar la autonomía escolar.",
        fullDescription: "Acompañamiento psicopedagógico especializado para estudiantes. Nos enfocamos no solo en la resolución de tareas diarias, sino en la enseñanza de técnicas de estudio, mejora de la concentración y fomento de la autonomía escolar en un ambiente colaborativo y libre de estrés.",
        startDate: "Setiembre 2024 (Año lectivo)",
        schedule: "Lunes a Jueves, 15:00 a 17:00",
        duration: "Continuo",
        spots: 15,
        price: "$150 / mensual",
        instructors: ["Lic. Sofía Carpio"],
        benefits: ["Autonomía", "Mejora calificaciones", "Reducción de ansiedad escolar"],
        isActive: true
    },
    {
        id: "hidroterapia-bienestar",
        slug: "hidroterapia-bienestar-general",
        name: "Ciclo: Hidroterapia y Relajación Muscular",
        area: "Terapia Acuática",
        ageGroup: "Todos",
        modality: "Presencial",
        shortDescription: "Aprovecha los beneficios terapéuticos del agua sin impacto articular.",
        fullDescription: "Sesiones grupales que aprovechan los beneficios terapéuticos del agua. Indicado tanto para la rehabilitación sin impacto articular como para el manejo del estrés crónico y tensión neuromuscular aguda. El ambiente sin gravedad relativa permite estiramientos imposibles en suelo.",
        startDate: "Inicios de cada mes",
        schedule: "Miércoles 19:00",
        duration: "4 semanas (Renovables)",
        spots: 6,
        price: "$60 / mensual",
        instructors: ["Ft. Elena Garcés"],
        benefits: ["Relajación profunda", "Cero impacto articular", "Mejora circulación"],
        isActive: true
    },
    {
        id: "escuela-para-padres",
        slug: "escuela-para-padres-online",
        name: "Escuela de Formación Integral para Padres",
        area: "Orientación Familiar",
        ageGroup: "Adultos",
        modality: "Virtual",
        shortDescription: "Charlas y orientación sobre crianzas respetuosas y manejo de límites.",
        fullDescription: "Módulos de capacitación y apoyo psicológico dirigidos a padres y madres vía Zoom. Orientación sobre pautas de crianza respetuosa, manejo de límites, resolución de conflictos en el hogar y promoción del bienestar familiar en la era digital.",
        startDate: "10 de Septiembre, 2024",
        schedule: "Sábados alternos, 10:00 a 11:30",
        duration: "6 Sesiones",
        spots: 50,
        price: "Gratuito para familiares activos",
        instructors: ["Equipo Multidisciplinario AYRE"],
        benefits: ["Resolución de crisis", "Unión familiar", "Educación emocional"],
        isActive: true
    }
];

/**
 * Retorna todos los programas disponibles.
 */
export function getAllProgramas(): Programa[] {
    return PROGRAMAS;
}

/**
 * Retorna programas filtrados por un grupo de edad específico.
 */
export function getProgramasByAgeGroup(ageGroup: Programa["ageGroup"]): Programa[] {
    return PROGRAMAS.filter(programa => programa.ageGroup === ageGroup || programa.ageGroup === "Todos");
}

/**
 * Retorna un programa específico por su ID.
 */
export function getProgramaById(id: string): Programa | undefined {
    return PROGRAMAS.find(programa => programa.id === id);
}
