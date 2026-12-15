import type { NextConfig } from 'next';
import { isIndexable } from './src/lib/site';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    if (isIndexable()) return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
