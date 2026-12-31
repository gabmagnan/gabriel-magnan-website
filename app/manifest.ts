import { type MetadataRoute } from 'next';
import { en } from '@/content/en';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Gabriel Magnan',
    short_name: 'Gabriel Magnan',
    description: en.meta.description,
    start_url: '/',
    display: 'browser',
    background_color: '#131416',
    theme_color: '#131416',
    icons: [{ src: '/android-icon.png', sizes: '192x192', type: 'image/png' }],
  };
}
