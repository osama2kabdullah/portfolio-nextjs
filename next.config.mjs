/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'osama-abdullah.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.osama-abdullah.com',
        pathname: '/**',
      },
    ],
  },
  
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'X-XSS-Protection',
          value: '1; mode=block'
        },
        {
          key: 'Referrer-Policy',
          value: 'strict-origin-when-cross-origin'
        },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=()'
        }
      ]
    }
  ],

  redirects: async () => [
    // Add any redirects here as needed
    // Example: {
    //   source: '/old-page',
    //   destination: '/new-page',
    //   permanent: true,
    // }
  ],

  rewrites: async () => ({
    beforeFiles: [],
    afterFiles: [],
    fallback: []
  }),
};

export default nextConfig;
