import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGitHubPages ? '/site-templates/template-tech-computer' : (process.env.NEXT_PUBLIC_BASE_PATH ?? '');
const assetPrefix = isGitHubPages ? '/site-templates/template-tech-computer/' : (process.env.NEXT_PUBLIC_BASE_PATH ?? '');

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix,
  images: { unoptimized: true },
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;