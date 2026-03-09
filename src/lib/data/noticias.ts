import { Noticia } from "../types";

export const NOTICIAS: Noticia[] = [
    {
        id: "senales-retraso-lenguaje",
        slug: "senales-retraso-lenguaje-cuando-preocuparse",
        title: "¿Mi hijo tiene un retraso en el lenguaje? Cuándo es momento de buscar ayuda",
        date: "25 de Agosto, 2024",
        excerpt: "Es común escuchar \"ya hablará, los niños de ahora son perezosos\". Pero la ventana de los 2 a los 4 años es crítica. Descubre las señales de alerta rojas que no debes ignorar.",
        content: `
            <p>Una de las consultas más frecuentes que recibimos en el Centro AYRE es de padres preocupados porque su pequeño de dos años "aún no habla" o solo se comunica señalando. Las opiniones del entorno suelen restar importancia con frases como "su papá también habló tarde" o "ya hablará, solo es perezoso".</p>
            
            <h3>¿Qué dicen los especialistas?</h3>
            <p>La neurociencia es clara: los primeros tres años son la <strong>ventana crítica</strong> del neurodesarrollo. Durante este periodo, el cerebro del niño tiene una plasticidad que no volverá a repetirse en la vida adulta. Esperar pasivamente puede hacer que el niño pierda la oportunidad de recibir estimulación cuando su cerebro es más receptivo.</p>
            
            <h3>Señales de Alerta (Red Flags)</h3>
            <p>Te recomendamos agendar una valoración si tu hijo presenta alguna de estas características:</p>
            <ul>
                <li><strong>A los 12 meses:</strong> No balbucea, no señala objetos o no responde cuando lo llaman por su nombre.</li>
                <li><strong>A los 18 meses:</strong> No dice palabras sueltas claras (más allá de "mamá" o "papá") o no entiende instrucciones muy simples ("dame eso").</li>
                <li><strong>A los 24 meses (2 años):</strong> No une dos palabras ("quiero agua", "más leche") o su vocabulario es menor a 50 palabras.</li>
                <li><strong>A cualquier edad:</strong> Pérdida repentina de palabras o habilidades sociales que ya había adquirido.</li>
            </ul>

            <p>Recuerda: Una evaluación temprana no significa un diagnóstico grave. Muitas veces, un retraso leve se corrige rápidamente con pautas estructuradas aplicadas en casa bajo la guía de un especialista.</p>
        `,
        coverImage: "https://images.unsplash.com/photo-1544216717-3bbf52512659?q=80&w=1200&auto=format&fit=crop",
        author: {
            name: "Lic. Andrea Pazmiño",
            role: "Directora Clínica / Psicóloga",
            avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop"
        },
        category: "Psicología",
        readTime: 4
    },
    {
        id: "fisioterapia-despues-yeso",
        slug: "por-que-es-crucial-la-fisioterapia-despues-de-un-yeso",
        title: "Por qué quitarte el yeso es solo el 50% de la recuperación",
        date: "10 de Septiembre, 2024",
        excerpt: "Muchos pacientes abandonan el tratamiento tras retirar una inmovilización creyendo que el hueso sanó. Te explicamos los peligros clínicos de saltarse la rehabilitación.",
        content: `
            <p>La escena es común: un niño o un adulto joven sufre una fractura. Tras semanas de usar un yeso o una bota ortopédica, el médico finalmente dice las palabras esperadas: <em>"Ya podemos quitarlo. El hueso soldó bien"</em>. Para la mayoría de familias, ese es el día en que termina el problema. Sin embargo, clínicamente, ahí apenas comienza la fase dos.</p>

            <h3>El síndrome del miembro inmovilizado</h3>
            <p>¿Notaste que tu extremidad lucía más delgada y la piel distinta al quitar el yeso? Eso ocurre por la temida <strong>atrofia muscular</strong>. Cuando un músculo no se contrae y relaja diariamente, el cuerpo comienza a reabsorber sus fibras para ahorrar energía. En solo dos semanas de inmovilidad total se pierde una cantidad alarmante de masa muscular y la cápsula que rodea a las articulaciones se pega, volviéndose rígida.</p>

            <h3>Riesgos de no rehabilitar</h3>
            <ul>
                <li><strong>Falta de Propiocepción:</strong> Tu cuerpo temporalmente "olvida" cómo enviar señales de equilibrio correctas a ese tobillo o muñeca, haciéndote 5 veces más propenso a sufrir un esguince en los primeros meses.</li>
                <li><strong>Compensación articular:</strong> Si no recuperas el rango de movimiento completo por el dolor inicial, tu cuerpo compensará usando mal la rodilla o la cadera, generando dolores nuevos mucho más complejos a largo plazo.</li>
                <li><strong>Adherencia fascial:</strong> Las cicatrices internas pueden pegarse a los tendones, restringiendo para siempre la flexibilidad si no reciben masaje transversal y estiramiento.</li>
            </ul>

            <p>Nuestro equipo de fisioterapia deportiva en AYRE evalúa cómo has quedado tras la inmovilización, aplicará terapia manual para liberar tejidos estancados y, sobre todo, te enseñará la dosis perfecta de ejercicios de carga progresiva para que tu extremidad quede tan fuerte o más que antes de la caída.</p>
        `,
        coverImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
        author: {
            name: "Ft. Diego Mora",
            role: "Coordinador de Fisioterapia",
            avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=150&auto=format&fit=crop"
        },
        category: "Fisioterapia",
        readTime: 5
    },
    {
        id: "gestionar-berrinches",
        slug: "como-gestionar-berrinches-sin-perder-la-calma",
        title: "El iceberg de los berrinches: ¿Qué pide a gritos tu hijo?",
        date: "02 de Octubre, 2024",
        excerpt: "Los desbordes emocionales infantiles no son manipulación, son una falla temporal del sistema. Te enseñamos estrategias desde la neurociencia para acompañarlos.",
        content: `
            <p>Acostados en el piso del supermercado. Llantos incontrolables a la hora de bañarse. Patadas porque la tostada se rompió por la mitad. Casi todos los padres han sentido que la sangre les hierve o han experimentado profunda la vergüenza social cuando estalla una "pataleta".</p>

            <p>Pero para abordar este gran dilema de la crianza, debemos cambiar urgentemente nuestra forma de ver lo que sucede: <strong>un berrinche no es manipulación.</strong></p>

            <h3>El cerebro secuestrado</h3>
            <p>A nivel de neuroarquitectura, los niños pequeños tienen un cerebro límbico (el que procesa el pánico, la frustración y la alarma) enorme y sumamente reactivo. Al mismo tiempo, su corteza prefrontal (la zona racional encargada de calmarse y pensar <em>"bueno, no es tan grave no tener ese dulce"</em>) es mínima y termina de desarrollarse a los 25 años.</p>

            <p>Cuando ocurre un berrinche colosal, su "alarma de incendios" interna suena tan fuerte que literalmente apaga el cableado hacia el cerebro racional. En ese instante de colapso, escuchar tus gritos o largos discursos sobre por qué se porta mal sirve exactamente para nada. Es como gritarle instrucciones de vuelo a alguien que se está cayendo sin paracaídas.</p>

            <h3>¿Cómo intervenir?</h3>
            <ol>
                <li><strong>Maneja tu propia alarma:</strong> Respira profundo. Si tú te alteras, le confirmas al cerebro primitivo del niño que efectivamente hay un peligro mortal en el ambiente que justifica su nivel de pánico. Eres su faro.</li>
                <li><strong>Conecta antes de redirigir:</strong> Baja a su altura física. <em>"Veo que estás muy, muy enojado porque querías ese juguete. Es frustrante, lo sé"</em>. Nombrar la emoción baja la intensidad eléctrica del cerebro en segundos.</li>
                <li><strong>Mantén el límite con amor:</strong> Empatizar con su frustración no significa ceder. <em>"Entiendo tu furia, pero no compraremos el juguete hoy. Estoy aquí para abrazarte si lo necesitas."</em></li>
            </ol>
            
            <p>En nuestros ciclos de <em>Escuela de Padres</em> profundizamos en estas técnicas y las practicamos con casos reales, construyendo estrategias personalizadas para la sensibilidad única de cada niño.</p>
        `,
        coverImage: "https://images.unsplash.com/photo-1627916527015-ab1b9fe44b20?q=80&w=1200&auto=format&fit=crop",
        author: {
            name: "Psic. Valeria Endara",
            role: "Terapeuta Infantil y Familiar",
            avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=150&auto=format&fit=crop"
        },
        category: "Crianza",
        readTime: 6
    },
    {
        id: "hidroterapia-beneficios",
        slug: "magia-de-la-hidroterapia-infantil",
        title: "La magia de la Hidroterapia en el neurodesarrollo",
        date: "15 de Noviembre, 2024",
        excerpt: "Para un niño con problemas de motricidad, la gravedad del mundo exterior es su mayor barrera magnética. Descubre cómo el agua rompe esas barreras.",
        content: `
            <p>Cuando un adulto entra a una piscina, suele notar lo ligero que se vuelve su cuerpo. Ahora imagina ese mismo efecto en un bebé que nació con hipertonía (músculos extremadamente rígidos) o con un síndrome que le causa debilidad profunda. Sentir el peso de su propio cuerpo tumbado en una colchoneta convencional demanda de ellos una energía titánica.</p>

            <p>La <strong>hidroterapia pediátrica</strong> no trata de "enseñar a nadar". Es un vehículo avanzado de neurorehabilitación donde usamos el entorno acuático para resetear el cuerpo hacia un mundo de <em>gravedad cero</em>.</p>

            <h3>Los 3 Grandes Beneficios</h3>
            <ul>
                <li><strong>Alivio Articular y del Tono:</strong> El agua a una temperatura controlada (alrededor de los 32-34°C) es un relajante muscular natural. Permite soltar contracturas crónicas sin el estrés doloroso de un masaje forzoso en camilla.</li>
                <li><strong>Resistencia Tridimensional:</strong> Mover un brazo en el aire ejercita pocos músculos del hombro, pero mover un brazo bajo el agua enfrenta resistencia sin impactar la articulación en absoluto. Construimos fuerza real, jugando.</li>
                <li><strong>El factor lúdico:</strong> Si a un niño de 3 años le dices "debemos repetir este estiramiento de pierna doloroso diez veces", seguramente llorará. Pero si le dices "vamos a alcanzar la pelota azul flotante saltando como ranitas bajo el agua", ganará movilidad riendo y su cerebro asociará el movimiento con victoria y alegría.</li>
            </ul>

            <p>Las sonrisas que ocurren dentro del tanque terapéutico del Centro AYRE cuando un niño logra sostener su tronco sin apoyo por primera vez son el testimonio más hermoso del poder sanador que tiene el agua cuando se dosifica con ciencia.</p>
        `,
        coverImage: "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?q=80&w=1200&auto=format&fit=crop",
        author: {
            name: "Ft. Elena Garcés",
            role: "Fisioterapeuta Pediátrica",
            avatar: "https://images.unsplash.com/photo-1594824432258-f56f17d5e4b6?q=80&w=150&auto=format&fit=crop"
        },
        category: "Estimulación",
        readTime: 3
    }
];

/**
 * Retorna todos los artículos del blog ordenados desde el más reciente
 */
export function getAllNoticias(): Noticia[] {
    return [...NOTICIAS].reverse(); // Simple reverse to have latest first since array is chronological
}

/**
 * Retorna las 3 noticias más recientes (útil para la landing page o footers)
 */
export function getRecentNoticias(limit: number = 3): Noticia[] {
    return getAllNoticias().slice(0, limit);
}

/**
 * Busca un artículo por su slug
 */
export function getNoticiaBySlug(slug: string): Noticia | undefined {
    return NOTICIAS.find(post => post.slug === slug);
}

/**
 * Obtener noticias relacionadas de la misma categoría
 */
export function getRelatedNoticias(currentId: string, category: string, limit: number = 2): Noticia[] {
    return NOTICIAS
        .filter(post => post.category === category && post.id !== currentId)
        .slice(0, limit);
}
