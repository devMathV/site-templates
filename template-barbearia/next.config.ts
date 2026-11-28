import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages serves static files; the repository name prefixes project-site URLs.
  output: 'export',
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  images: { unoptimized: true },
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
