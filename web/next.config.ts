import type { NextConfig } from 'next';
import { isIndexable } from './src/lib/site';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Old desktop routes go to the matching phone-site page until a desktop design exists.
  async redirects() {
    return [
      { source: '/about', destination: '/about/team', permanent: false },
      { source: '/impact', destination: '/more', permanent: false },
      { source: '/sign-in', destination: '/team-portal', permanent: false },
      { source: '/academy/:path*', destination: '/learn/esp32', permanent: false },
      { source: '/sponsors', destination: '/partners', permanent: false },
      { source: '/sponsors/profile', destination: '/partners', permanent: false },
      { source: '/partner', destination: '/partners/apply', permanent: false },
      { source: '/events/robotnexus-2026/:path*', destination: '/events/robotnexus-3', permanent: false },
      { source: '/events/robotnexus-2026', destination: '/events/robotnexus-3', permanent: false },
    ];
  },
  async headers() {
    if (isIndexable()) return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
