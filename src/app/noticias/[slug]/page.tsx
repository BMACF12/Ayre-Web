import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getAllNoticias, getNoticiaBySlug, getRecentNoticias } from '@/lib/data/noticias';
import { Clock, ArrowLeft, ArrowRight, User, Calendar, Share2, Facebook, Linkedin, Twitter } from 'lucide-react';
import { ROUTES } from '@/lib/constants';

interface NoticiaProps {
    params: {
        slug: string;
    };
}

// ─── Generación Estática (SSG) ──────────────────────────────────────────────────
export async function generateStaticParams() {
    const noticias = getAllNoticias();
    return noticias.map((noticia) => ({
        slug: noticia.slug,
    }));
}

// ─── Metadata Dinámica para SEO ─────────────────────────────────────────────────
export async function generateMetadata({ params }: NoticiaProps): Promise<Metadata> {
    const noticia = getNoticiaBySlug(params.slug);

    if (!noticia) {
        return {
            title: 'Artículo no encontrado | Centro AYRE',
        };
    }

    return {
        title: `${noticia.title} | Blog Médico AYRE`,
        description: noticia.excerpt,
        openGraph: {
            title: noticia.title,
            description: noticia.excerpt,
            type: 'article',
            publishedTime: noticia.date,
            authors: [noticia.author.name],
            images: [
                {
                    url: noticia.coverImage,
                    width: 1200,
                    height: 630,
                    alt: noticia.title,
                },
            ],
        },
    };
}

// ─── Componente de Página ───────────────────────────────────────────────────────
export default function NoticiaDetailPage({ params }: NoticiaProps) {
    const noticia = getNoticiaBySlug(params.slug);

    if (!noticia) {
        notFound();
    }

    // Obtener artículos recientes para el sidebar (excluyendo el actual)
    const recentArticles = getRecentNoticias(4).filter(n => n.id !== noticia.id).slice(0, 3);

    return (
        <main className="min-h-screen bg-stone-50 pb-20">
            {/* ─── Hero Section de la Noticia ────────────────────────────────────── */}
            <header className="relative w-full h-[60vh] min-h-[500px] max-h-[800px] flex items-end">
                {/* Imagen de Fondo (Parallax simulado) */}
                <div className="absolute inset-0 w-full h-full">
                    <Image
                        src={noticia.coverImage}
                        alt={noticia.title}
                        fill
                        className="object-cover"
                        priority
                        quality={90}
                        sizes="100vw"
                    />
                    {/* Gradiente dramático para lectura */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent" />
                </div>

                {/* Contenido Titular (Inferior-Izquierdo) */}
                <div className="container-ayre relative z-10 pb-16">
                    <div className="max-w-4xl">
                        {/* Botón Volver */}
                        <Link
                            href={ROUTES.NOTICIAS}
                            className="inline-flex items-center gap-2 text-stone-300 hover:text-white transition-colors text-sm font-semibold mb-8 group"
                        >
                            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-ayre-500 group-hover:text-white transition-all">
                                <ArrowLeft size={16} />
                            </div>
                            Volver al Blog
                        </Link>

                        {/* Etiquetas */}
                        <div className="flex items-center gap-3 mb-6">
                            <span className="px-4 py-1.5 bg-ayre-500 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                                {noticia.category}
                            </span>
                            <span className="flex items-center gap-1.5 text-stone-300 text-sm font-medium">
                                <Clock size={16} />
                                {noticia.readTime} min lectura
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                            {noticia.title}
                        </h1>

                        <p className="text-xl md:text-2xl text-stone-300 leading-relaxed text-balance line-clamp-3">
                            {noticia.excerpt}
                        </p>
                    </div>
                </div>
            </header>

            {/* ─── Cuerpo del Artículo y Sidebar ─────────────────────────────────── */}
            <div className="container-ayre relative -mt-8 mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">

                {/* COLUMNA IZQUIERDA: Articulo (2/3) */}
                <article className="lg:w-2/3 bg-white rounded-[2.5rem] p-8 md:p-12 shadow-soft-xl border border-stone-100 z-20">

                    {/* Ficha de Autor */}
                    <div className="flex items-center justify-between border-b border-stone-100 pb-8 mb-10">
                        <div className="flex items-center gap-4">
                            {noticia.author.avatar ? (
                                <Image
                                    src={noticia.author.avatar}
                                    alt={noticia.author.name}
                                    width={64} height={64}
                                    className="rounded-full object-cover border-2 border-stone-100"
                                />
                            ) : (
                                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 border-2 border-stone-50">
                                    <User size={24} />
                                </div>
                            )}
                            <div>
                                <p className="text-lg font-bold text-stone-900">{noticia.author.name}</p>
                                <p className="text-sm font-semibold text-ayre-600">{noticia.author.role}</p>
                            </div>
                        </div>

                        <div className="hidden sm:flex flex-col items-end text-stone-400 text-sm font-medium">
                            <span className="flex items-center gap-2">
                                <Calendar size={16} />
                                {noticia.date}
                            </span>
                        </div>
                    </div>

                    {/* Contenido HTML del Blog */}
                    <div
                        className="prose prose-lg md:prose-xl prose-stone max-w-none
                            prose-headings:font-heading prose-headings:font-bold prose-headings:text-stone-900
                            prose-h3:text-2xl prose-h3:mt-10 prose-h3:mb-4
                            prose-p:text-stone-600 prose-p:leading-relaxed prose-p:mb-6
                            prose-a:text-ayre-600 hover:prose-a:text-ayre-700
                            prose-li:text-stone-600 prose-ul:my-6
                            prose-strong:text-stone-800 focus:outline-none"
                        dangerouslySetInnerHTML={{ __html: noticia.content }}
                    />

                    {/* Compartir Redes */}
                    <div className="mt-16 pt-8 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <span className="text-stone-900 font-bold font-heading flex items-center gap-2">
                            <Share2 size={20} className="text-ayre-500" />
                            Compartir este artículo:
                        </span>
                        <div className="flex items-center gap-3">
                            <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#1877F2] hover:text-white transition-colors">
                                <Facebook size={18} />
                                <span className="sr-only">Facebook</span>
                            </button>
                            <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#1DA1F2] hover:text-white transition-colors">
                                <Twitter size={18} />
                                <span className="sr-only">Twitter</span>
                            </button>
                            <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#0A66C2] hover:text-white transition-colors">
                                <Linkedin size={18} />
                                <span className="sr-only">LinkedIn</span>
                            </button>
                        </div>
                    </div>
                </article>

                {/* COLUMNA DERECHA: Sidebar & Conversión (1/3) */}
                <aside className="lg:w-1/3 pt-12 lg:pt-0 space-y-10">

                    {/* Caja de Conversión CTA (Sticky) */}
                    <div className="bg-ayre-900 rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden lg:sticky lg:top-32">
                        {/* Decoración de fondo */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-ayre-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                        <h4 className="text-2xl font-heading font-bold mb-4 relative z-10">
                            ¿Identificaste alguna de estas señales?
                        </h4>
                        <p className="text-ayre-100 mb-8 leading-relaxed text-sm relative z-10">
                            No dejes dudas a la deriva. Nuestro equipo del {noticia.category} está listo para brindarte claridad profesional. Una valoración temprana es la mejor herramienta de prevención que puedes darle a tu familia.
                        </p>

                        <Link
                            href={ROUTES.CONTACTO}
                            className="flex items-center justify-center w-full gap-2 px-6 py-4 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-soft hover:shadow-glow-orange group relative z-10"
                        >
                            Agendar Valoración
                            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <p className="text-xs text-ayre-300/80 mt-4 text-center relative z-10 font-medium">
                            Sin compromisos • Contacto directo por WhatsApp
                        </p>
                    </div>

                    {/* Más Artículos Recientes */}
                    <div>
                        <h4 className="text-xl font-heading font-bold text-stone-900 mb-6 flexItems-center gap-2">
                            Te puede interesar
                        </h4>
                        <div className="flex flex-col gap-6">
                            {recentArticles.map((rec) => (
                                <Link
                                    href={`/noticias/${rec.slug}`}
                                    key={rec.id}
                                    className="group flex gap-4 items-center bg-white p-3 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-all"
                                >
                                    {/* Miniatura */}
                                    <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-stone-100">
                                        <Image
                                            src={rec.coverImage}
                                            alt={rec.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                            sizes="96px"
                                        />
                                    </div>
                                    {/* Contenido Mini */}
                                    <div className="flex flex-col justify-center py-1">
                                        <span className="text-xs font-bold uppercase tracking-wider text-ayre-500 mb-1">
                                            {rec.category}
                                        </span>
                                        <h5 className="text-sm font-bold text-stone-900 group-hover:text-ayre-600 transition-colors line-clamp-2 leading-snug">
                                            {rec.title}
                                        </h5>
                                        <span className="text-xs text-stone-400 mt-2 font-medium">
                                            {rec.date}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </aside>

            </div>
        </main>
    );
}
