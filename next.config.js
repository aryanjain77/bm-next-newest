const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  turbopack: {
    resolveAlias: {
      '@assets': './attached_assets',
    },
  },
  webpack: (config) => {
    config.resolve.alias['@assets'] = path.resolve(__dirname, 'attached_assets');
    return config;
  },
}

module.exports = nextConfig
