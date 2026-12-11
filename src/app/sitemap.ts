import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/metadata';
export const revalidate = 3600;
// Onepage: Textos e Fragmentos ocultos por enquanto.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/creditos', '/privacidade'].map((path) => ({ url: `${siteUrl}${path}` }));
}
