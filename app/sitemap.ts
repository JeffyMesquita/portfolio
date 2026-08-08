import { getAllProjects } from '../lib/projects';
import { SITE_URL } from '../lib/seo';
import type { MetadataRoute } from 'next';

const PORTFOLIO_UPDATED_AT = new Date('2026-08-07T00:00:00-03:00');

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: PORTFOLIO_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/servicos`,
      lastModified: PORTFOLIO_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects/personal`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects/landing`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects/tests`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/politica-de-privacidade`,
      lastModified: new Date('2026-04-16T00:00:00-03:00'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getAllProjects().map(
    (project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      changeFrequency: 'monthly',
      priority: project.section === 'landing' ? 0.8 : 0.7,
    }),
  );

  return [...staticRoutes, ...projectRoutes];
}
