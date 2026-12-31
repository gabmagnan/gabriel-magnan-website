import { type Metadata } from 'next';
import { type Content } from '@/content/types';
import { GITHUB_URL, LINKEDIN_URL, SITE_URL } from '@/lib/site';

type PageSeo = { title: string; description: string; path: string };

// Titles of inner pages get " | Gabriel Magnan" from the template in app/layout.tsx.
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  const shared = path === '/' ? title : `${title} | Gabriel Magnan`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_CA',
      siteName: 'Gabriel Magnan',
      title: shared,
      description,
      url: path,
      images: [
        {
          url: '/opengraph-image.png',
          width: 1200,
          height: 630,
          alt: 'Gabriel Magnan, software developer in Montréal',
        },
      ],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export function structuredData(content: Content) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Gabriel Magnan',
        url: SITE_URL,
        image: `${SITE_URL}/portrait.webp`,
        jobTitle: 'Software developer',
        description: content.meta.description,
        worksFor: { '@type': 'Organization', name: 'Dialogue' },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Montréal',
          addressRegion: 'QC',
          addressCountry: 'CA',
        },
        knowsAbout: content.technologies.groups.flatMap((group) => group.main),
        knowsLanguage: ['fr', 'en', 'es'],
        sameAs: [LINKEDIN_URL, GITHUB_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Gabriel Magnan',
        url: SITE_URL,
        inLanguage: 'en',
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };
}
