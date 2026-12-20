import type { NextConfig } from 'next';

// Static export: `npm run build` writes the finished site to /out (upload it to any host).
// On Vercel you can remove `output` and `images.unoptimized` to get image optimization.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
