import { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/admin/', '/undefined'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
