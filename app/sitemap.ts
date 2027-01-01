import type { MetadataRoute } from 'next';
import { getProjects } from '@/lib/projects';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    { url: `${site.url}/cv/`, priority: 0.8 },
    ...getProjects().map((p) => ({ url: `${site.url}/projects/${p.slug}/`, priority: p.featured ? 0.8 : 0.6 })),
  ];
}
