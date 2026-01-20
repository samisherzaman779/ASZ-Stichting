import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ASZ Stichting - Bespoke Tailoring Excellence',
    short_name: 'ASZ Stichting',
    description: 'Premium custom tailoring services',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf8f5',
    theme_color: '#2a3f6e',
    icons: [
      {
        src: '/logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
