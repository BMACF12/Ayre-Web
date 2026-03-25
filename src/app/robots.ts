import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/admin/'], // Reglas típicas para evitar indexar áreas privadas o APIs
        },
        sitemap: 'https://centroayre.com/sitemap.xml',
    };
}
