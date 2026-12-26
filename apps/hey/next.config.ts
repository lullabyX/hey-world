import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@hey-world/ui',
    '@hey-world/components',
    '@hey-world/lib',
  ],
  // The planets page is one self-contained HTML file, outside the site layout.
  async rewrites() {
    return [{ source: '/planets', destination: '/planets/index.html' }];
  },
};

export default nextConfig;
