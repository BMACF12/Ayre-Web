import { MiembroEquipo } from "../types";

export const EQUIPO: MiembroEquipo[] = [
    {
        id: "andrea-pazmino",
        name: "Lic. Andrea Pazmiño",
        role: "Directora Clínica",
        specialty: "Psicología Clínica y Estimulación Temprana",
        photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
        shortBio: "Especialista en desarrollo cognitivo infantil con más de 12 años guiando familias.",
        fullBio: "Andrea es la fundadora y fuerza motriz detrás del Centro AYRE. Con una profunda pasión por el desarrollo neuropsicológico en etapas tempranas, ha dedicado sus últimos doce años a crear metodologías lúdicas y efectivas para niños con y sin neurodivergencias. Su enfoque se centra en capacitar a los padres para que sean los principales terapeutas de sus hijos en casa.",
        qualifications: [
            "Licenciada en Psicología Clínica (PUCE)",
            "Máster en Neuropsicología Infantil (Universidad de la Rioja)",
            "Certificación Internacional en Integración Sensorial"
        ],
        experienceYears: 12,
        quote: "El puente más corto entre un niño y su aprendizaje es siempre el amor y el juego.",
        socials: {
            linkedin: "#",
            email: "direccion@ayre.com"
        }
    },
    {
        id: "martin-lomas",
        name: "Psic. Martín Lomas",
        role: "Psicólogo Clínico Senior",
        specialty: "Terapia de Adolescentes y Adultos",
        photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop",
        shortBio: "Experto en manejo de ansiedad, depresión y desarrollo de habilidades sociales en jóvenes.",
        fullBio: "Martín lidera el departamento de salud mental para adolescentes y adultos. Su experiencia abarca desde el tratamiento de trastornos de ansiedad y depresión hasta talleres grupales para mejorar la autoestima y comunicación asertiva. Su estilo terapéutico es cercano, libre de juicios y orientado a dar herramientas prácticas para el día a día.",
        qualifications: [
            "Psicólogo Clínico (USFQ)",
            "Diplomado en Terapias Contextuales (ACT y DBT)",
            "Especialista en Terapia Cognitivo-Conductual"
        ],
        experienceYears: 8,
        quote: "Sanar no significa que el daño no existió, sino que ya no controla tu vida.",
        socials: {
            linkedin: "#",
        }
    },
    {
        id: "diego-mora",
        name: "Ft. Diego Mora",
        role: "Coordinador de Fisioterapia",
        specialty: "Rehabilitación Traumatológica y Deportiva",
        photoUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
        shortBio: "Fisioterapeuta apasionado por el movimiento, enfocado en recuperar la funcionalidad total de sus pacientes.",
        fullBio: "Diego es el encargado de devolverle el movimiento y la independencia a nuestros pacientes adultos y geriátricos. Combina sus conocimientos biomecánicos con una empatía innata para diseñar rutinas de rehabilitación que retan al cuerpo de manera segura. Su especialidad en fisioterapia deportiva también lo hace el favorito de atletas en recuperación.",
        qualifications: [
            "Licenciado en Terapia Física y Rehabilitación",
            "Certificación en Terapia Manual Ortopédica",
            "Experto en Punción Seca y Kinesiotape"
        ],
        experienceYears: 10,
        quote: "El movimiento es medicina. Mi trabajo es enseñarte la dosis correcta.",
        socials: {
            instagram: "#",
        }
    },
    {
        id: "sofia-carpio",
        name: "Lic. Sofía Carpio",
        role: "Psicopedagoga",
        specialty: "Dificultades de Aprendizaje e Inclusión",
        photoUrl: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=600&auto=format&fit=crop",
        shortBio: "Especialista en crear caminos de aprendizaje personalizados para niños que aprenden diferente.",
        fullBio: "Sofía es la luz guía para estudiantes que enfrentan retos académicos. A través evaluaciones comprensivas, diseña planes psicopedagógicos únicos. Lidera el 'Club de Tareas y Hábitos de Estudio', donde transforma la frustración escolar en autonomía y confianza, enseñando a los niños *cómo* aprender según sus propias fortalezas.",
        qualifications: [
            "Licenciada en Psicopedagogía",
            "Máster en Dificultades del Aprendizaje",
            "Especialista en TDAH y Dislexia"
        ],
        experienceYears: 7,
        quote: "Si un niño no aprende de la forma en que enseñamos, debemos enseñar de la forma en que él aprende.",
        socials: {
            linkedin: "#"
        }
    },
    {
        id: "elena-garces",
        name: "Ft. Elena Garcés",
        role: "Fisioterapeuta Pediátrica",
        specialty: "Neurorehabilitación Infantil y Terapia Acuática",
        photoUrl: "https://images.unsplash.com/photo-1594824432258-f56f17d5e4b6?q=80&w=600&auto=format&fit=crop",
        shortBio: "Experta en desarrollo neuromotor infantil utilizando el juego y el agua como herramientas principales.",
        fullBio: "Elena tiene un don especial para conectar con los más pequeños. Es la principal instructora de los ciclos de Hidroterapia en AYRE. Ayuda a bebés y niños a superar retrasos motores graves mediante rutinas acuáticas donde ellos sienten que simplemente están jugando. Su formación en neurodesarrollo le permite intervenir de manera científica y cálida a la vez.",
        qualifications: [
            "Licenciada en Fisioterapia",
            "Especialidad en Neurorehabilitación Pediátrica (Concepto Bobath)",
            "Instructora Certificada de Hidroterapia (Técnica Halliwick)"
        ],
        experienceYears: 6,
        quote: "En la superficie o bajo el agua, cada pequeño avance es un triunfo monumental."
    },
    {
        id: "valeria-endara",
        name: "Psic. Valeria Endara",
        role: "Terapeuta Infantil y Familiar",
        specialty: "Gestión Emocional Infantil y Crianza Respetuosa",
        photoUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
        shortBio: "Acompaña a familias a decodificar las emociones de sus hijos para construir hogares en paz.",
        fullBio: "Valeria entiende que el niño es parte de un sistema: la familia. Por eso, sus sesiones infantiles siempre involucran el bienestar y la educación de los padres. Lidera la Escuela Integral para Padres y codirige el taller de Habilidades Sociales para Teens. Sus sesiones están llenas de herramientas creativas, arte-terapia y escucha activa empatica.",
        qualifications: [
            "Psicóloga Clínica UCE",
            "Diplomado Intervención Temprana y Apego Seguro",
            "Educadora Certificada de Disciplina Positiva"
        ],
        experienceYears: 5,
        socials: {
            instagram: "#"
        }
    }
];

/**
 * Retorna todos los miembros del equipo.
 */
export function getAllTeamMembers(): MiembroEquipo[] {
    return EQUIPO;
}

/**
 * Retorna un profesional por su ID.
 */
export function getTeamMemberById(id: string): MiembroEquipo | undefined {
    return EQUIPO.find(member => member.id === id);
}

/**
 * Retorna los profesionales filtrados de manera similar a un área de especialidad general
 */
export function getTeamMembersByRole(roleFilter: string): MiembroEquipo[] {
    return EQUIPO.filter(member => member.role.toLowerCase().includes(roleFilter.toLowerCase()) ||
        member.specialty.toLowerCase().includes(roleFilter.toLowerCase()));
}
