import type { MetadataRoute } from 'next';
import { canonical } from '@/lib/seo';
import { publishedArticles } from '@/lib/journal';
import { services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/treatments', '/about', '/specialists', '/contact', '/online-consultation', '/journal'];
  return [...paths, ...services.map(service => `/treatments/${service.slug}`), ...publishedArticles.map(article => `/journal/${article.slug}`)].map(path => ({ url: canonical(path) }));
}
