/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Enable Turbopack
  turbopack: {
    // Turbopack configuration (if needed)
  },
  // Remove webpack configuration as we're using Turbopack
};

export default nextConfig;
