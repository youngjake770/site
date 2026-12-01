import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'openheptagon Consulting',
    short_name: 'openheptagon',
    description: 'Expert React ecosystem development services',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0EA5E9',
    icons: [
      {
        src: '/logos/company-logo-transparent-preserved-line-colors.png',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
