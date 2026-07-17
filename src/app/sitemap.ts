import { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { absoluteUrl } from '@/lib/env';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: absoluteUrl('/'), lastModified, priority: 1.0 },
    { url: absoluteUrl('/archive'), lastModified, priority: 0.75 },
    ...projects.map((project) => ({
      url: absoluteUrl(`/work/${project.slug}`),
      lastModified,
      priority: project.featured ? 0.85 : 0.65,
    })),
  ];
}
