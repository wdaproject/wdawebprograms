import type { MetadataRoute } from 'next';
import { BRAND } from '@/lib/constants/brand';
import { getAllCategories, getAllPrograms } from '@/lib/registry';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/programs',
    '/categories',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map((path) => ({
    url: `${BRAND.siteUrl}${path}`,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1.0 : 0.8,
  }));

  const categoryRoutes = getAllCategories().map((category) => ({
    url: `${BRAND.siteUrl}/categories/${category.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const programRoutes = getAllPrograms().map((program) => ({
    url: `${BRAND.siteUrl}${program.route}`,
    changeFrequency: 'monthly' as const,
    priority: program.status === 'active' ? 0.9 : 0.5,
  }));

  return [...staticRoutes, ...categoryRoutes, ...programRoutes];
}
