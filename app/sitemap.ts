import type { MetadataRoute } from 'next';
import { services, site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes = ['', '/nosotros/', '/servicios/', '/proyectos/', '/contacto/'];
  const serviceRoutes = services.map((service) => `/servicios/${service.slug}/`);
  const now = new Date();

  return [...baseRoutes, ...serviceRoutes].map((route) => ({
    url: `${site.domain}${route}`,
    lastModified: now,
    changeFrequency: (route === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
    priority: route === '' ? 1 : route.startsWith('/servicios') ? 0.85 : 0.75
  }));
}
