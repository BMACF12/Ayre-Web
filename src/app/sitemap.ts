import { MetadataRoute } from 'next';
import { ROUTES } from '@/lib/constants';
import { getAllServices } from '@/lib/data/servicios';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://centroayre.com';

    // Rutas estáticas principales
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
        },
        {
            url: `${baseUrl}${ROUTES.NOSOTROS}`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}${ROUTES.SERVICIOS}`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}${ROUTES.EQUIPO}`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}${ROUTES.GALERIA}`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}${ROUTES.CONTACTO}`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.8,
        },
    ];

    // Rutas dinámicas de los servicios individuales
    const services = getAllServices();
    const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
        url: `${baseUrl}${ROUTES.SERVICIOS}/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    return [...staticRoutes, ...serviceRoutes];
}
