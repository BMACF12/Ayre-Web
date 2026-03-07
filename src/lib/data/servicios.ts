import { Servicio } from "../types";

export const SERVICES: Servicio[] = [
    {
        id: "psicologia",
        title: "Psicología",
        slug: "psicologia",
        category: "Salud Mental",
        iconName: "Brain",
        shortDescription: "Acompañamiento profesional y empático para fortalecer la salud mental, emocional y el desarrollo personal continuo.",
        fullDescription: "Nuestro servicio de psicología ofrece un espacio seguro y confidencial donde niños, adolescentes y adultos pueden explorar sus emociones, superar desafíos y desarrollar herramientas para una vida más plena. Nos enfocamos en terapias basadas en evidencia, adaptadas a las necesidades individuales de cada paciente.",
        benefits: [
            "Gestión emocional y reducción de ansiedad",
            "Mejora en las habilidades sociales",
            "Resolución de conflictos familiares",
            "Autoestima y autoconocimiento"
        ],
        details: [
            {
                title: "Terapia Infantil",
                description: "Abordaje lúdico para ayudar a los más pequeños a procesar emociones complejas."
            },
            {
                title: "Terapia para Adolescentes",
                description: "Espacio de escucha activa para acompañar los retos propios de esta etapa de desarrollo."
            },
            {
                title: "Asesoramiento a Padres",
                description: "Orientación y pautas de crianza positiva para fortalecer el núcleo familiar."
            }
        ],
        colorClass: "text-ayre-600",
        bgClass: "bg-ayre-50 border-ayre-100",
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
        isFeatured: true,
        recommendedFor: ["Niños", "Adolescentes", "Adultos", "Padres"]
    },
    {
        id: "fisioterapia",
        title: "Fisioterapia",
        slug: "fisioterapia",
        category: "Rehabilitación",
        iconName: "HeartPulse",
        shortDescription: "Recuperación, prevención y fortalecimiento de músculos y articulaciones para tu bienestar físico integral.",
        fullDescription: "La fisioterapia en AYRE busca restaurar, mantener y promover la función motora óptima. A través de evaluaciones exhaustivas y planes de tratamiento personalizados, ayudamos a nuestros pacientes a superar lesiones, mejorar su movilidad y prevenir futuros problemas físicos.",
        benefits: [
            "Alivio del dolor muscular y articular",
            "Recuperación post-operatoria y post-lesión",
            "Mejora de la postura y el equilibrio",
            "Prevención de lesiones deportivas"
        ],
        details: [
            {
                title: "Rehabilitación Física",
                description: "Tratamientos especializados para recuperar la funcionalidad tras traumatismos o cirugías."
            },
            {
                title: "Fisioterapia Pediátrica",
                description: "Atención temprana para corregir problemas posturales o de desarrollo motor infantil."
            },
            {
                title: "Terapia Manual",
                description: "Técnicas avanzadas de manipulación y masaje para reducir la tensión y mejorar la circulación."
            }
        ],
        colorClass: "text-ayre-600",
        bgClass: "bg-ayre-50 border-ayre-100",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
        isFeatured: true,
        recommendedFor: ["Atletas", "Adultos mayores", "Pacientes en recuperación", "Niños"]
    },
    {
        id: "estimulacion",
        title: "Estimulación Temprana",
        slug: "estimulacion-temprana",
        category: "Desarrollo",
        iconName: "Baby",
        shortDescription: "Impulsamos el desarrollo cognitivo, motriz y sensorial desde los primeros años en un entorno seguro.",
        fullDescription: "La estimulación temprana es fundamental en los primeros años de vida. Nuestros programas están diseñados para maximizar el potencial de desarrollo neurológico, físico y socioemocional del bebé o niño pequeño a través de juegos, ejercicios y actividades estructuradas y respetuosas.",
        benefits: [
            "Desarrollo de habilidades motoras finas y gruesas",
            "Estimulación del lenguaje y la comunicación",
            "Fomento de la curiosidad y el aprendizaje",
            "Fortalecimiento del vínculo afectivo padres-hijos"
        ],
        details: [
            {
                title: "Desarrollo Sensorial",
                description: "Actividades con texturas, sonidos, luces y olores para despertar los sentidos de forma equilibrada."
            },
            {
                title: "Motricidad Integral",
                description: "Ejercicios para fortalecer el control cefálico, el gateo, la marcha y la manipulación de objetos."
            },
            {
                title: "Evaluación del Desarrollo",
                description: "Seguimiento constante de los hitos del crecimiento para detectar y apoyar cualquier necesidad de forma temprana."
            }
        ],
        colorClass: "text-ayre-600",
        bgClass: "bg-ayre-50 border-ayre-100",
        image: "https://images.unsplash.com/photo-1519689680058-324335c75eba?q=80&w=800&auto=format&fit=crop",
        isFeatured: true,
        recommendedFor: ["Bebés de 0 a 3 años", "Niños preescolares", "Padres primerizos"]
    },
    {
        id: "tareas-dirigidas",
        title: "Tareas Dirigidas",
        slug: "tareas-dirigidas",
        category: "Educación",
        iconName: "BookOpen",
        shortDescription: "Refuerzo académico estructurado y acompañamiento guiado para el éxito y seguridad escolar.",
        fullDescription: "Sabemos que a veces los niños necesitan un impulso extra en su aprendizaje escolar. Nuestras sesiones de tareas dirigidas no solo buscan ayudar a completar las asignaciones, sino también a impartir hábitos de estudio, mejorar la concentración y fomentar la autonomía académica en un ambiente libre de presiones.",
        benefits: [
            "Creación de hábitos de estudio sólidos",
            "Mejor comprensión de las materias curriculares",
            "Reducción del estrés familiar por los deberes escolares",
            "Aumento de la confianza y el rendimiento académico"
        ],
        details: [
            {
                title: "Acompañamiento Escolar",
                description: "Asistencia directa en la realización de tareas y proyectos escolares diarios."
            },
            {
                title: "Técnicas de Estudio",
                description: "Enseñanza de métodos de organización, lectura comprensiva y preparación para exámenes."
            },
            {
                title: "Atención Especializada",
                description: "Apoyo específico para niños con dificultades de aprendizaje o déficit de atención."
            }
        ],
        colorClass: "text-ayre-600",
        bgClass: "bg-ayre-50 border-ayre-100",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
        isFeatured: true,
        recommendedFor: ["Estudiantes de primaria", "Estudiantes de secundaria", "Niños con TDAH"]
    },
    {
        id: "hidroterapia",
        title: "Hidroterapia",
        slug: "hidroterapia",
        category: "Rehabilitación",
        iconName: "Waves",
        shortDescription: "Favorece coordinación, respiración y confianza. ¡Una experiencia poderosa que impulsa el crecimiento real!",
        fullDescription: "La hidroterapia utiliza las propiedades físicas del agua (temperatura, flotabilidad y resistencia) para tratar diversas patologías y estimular el neurodesarrollo en un ambiente lúdico. Al estar en el agua, el peso corporal disminuye, facilitando movimientos que fuera del agua pueden resultar difíciles o dolorosos.",
        benefits: [
            "Relajación muscular intensa y reducción de espasmos",
            "Mejora de la circulación sanguínea y respiración",
            "Aumento del equilibrio y la propiocepción",
            "Desarrollo de la fuerza sin impacto articular"
        ],
        details: [
            {
                title: "Terapia Acuática Infantil",
                description: "Estimulación neurosensorial y motora para bebés y niños en una piscina climatizada."
            },
            {
                title: "Rehabilitación en Agua",
                description: "Ejercicios guiados de bajo impacto para la recuperación postraumática."
            },
            {
                title: "Manejo del Dolor",
                description: "Sesiones relajantes para aliviar tensiones crónicas y dolores neuromusculares."
            }
        ],
        colorClass: "text-gold-600",
        bgClass: "bg-gold-50 border-gold-100",
        image: "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?q=80&w=800&auto=format&fit=crop",
        isFeatured: true,
        badge: "Promo Especial Inauguración ✨",
        recommendedFor: ["Bebés", "Niños", "Pacientes con dolor crónico", "Rehabilitación"]
    }
];

/**
 * Retorna todos los servicios disponibles.
 */
export function getAllServices(): Servicio[] {
    return SERVICES;
}

/**
 * Retorna un solo servicio por su ID o Slug.
 */
export function getServiceBySlug(slug: string): Servicio | undefined {
    return SERVICES.find(service => service.slug === slug || service.id === slug);
}
