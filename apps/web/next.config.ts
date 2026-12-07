import type { NextConfig } from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // monorepo: trace files from the workspace root, not from a stray lockfile above it
  outputFileTracingRoot: path.join(__dirname, '../../'),
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2560],
  },
  experimental: {
    optimizePackageImports: ['gsap'],
    // admin photo uploads (camera shots) go through a server action
    serverActions: { bodySizeLimit: '10mb' },
    // inline the (small) stylesheet so first paint does not wait on a render-blocking CSS request
    inlineCss: true,
  },
  async headers() {
    return [
      {
        source: '/media/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
