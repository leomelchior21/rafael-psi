import type { NextConfig } from 'next';
const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**' }],
  },
  poweredByHeader: false,
  // Onepage: Textos e Fragmentos ocultos por enquanto; as antigas páginas internas
  // apontam para as seções da home. Redirecionamentos temporários (307), fáceis de remover.
  async redirects() {
    return [
      { source: '/textos', destination: '/', permanent: false },
      { source: '/textos/:slug*', destination: '/', permanent: false },
      { source: '/fragmentos', destination: '/', permanent: false },
      { source: '/sobre', destination: '/#sobre', permanent: false },
      { source: '/clinica', destination: '/#clinica', permanent: false },
      { source: '/contato', destination: '/#contato', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};
export default config;
