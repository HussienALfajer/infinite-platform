import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
const noindex = process.env.NEXT_PUBLIC_NOINDEX !== 'false';
const mediaUrl = new URL(process.env.S3_PUBLIC_URL ?? 'http://localhost:9000/media');

const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: mediaUrl.protocol.replace(':', '') as 'http' | 'https',
        hostname: mediaUrl.hostname,
        port: mediaUrl.port,
        pathname: `${mediaUrl.pathname}/**`,
      },
    ],
  },
  async headers() {
    // The demo track must stay out of search engines (docs/19-roadmap.md).
    return noindex
      ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
      : [];
  },
  async redirects() {
    // Keep the old site's product URLs (CLAUDE.md non-negotiable rule).
    return [{ source: '/products/:slug', destination: '/ar/products/:slug', permanent: true }];
  },
};

export default withNextIntl(config);
