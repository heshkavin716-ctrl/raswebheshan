import type { MetadataRoute } from 'next';
import { isIndexable } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isIndexable() ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
  };
}
