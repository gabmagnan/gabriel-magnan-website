import './globals.css';
import { type ReactNode } from 'react';
import { type Metadata, type Viewport } from 'next';
import { Red_Hat_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { en } from '@/content/en';
import { structuredData } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const redHat = Red_Hat_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-red-hat',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: en.meta.title, template: '%s | Gabriel Magnan' },
  description: en.meta.description,
  authors: [{ name: 'Gabriel Magnan', url: SITE_URL }],
  verification: { google: process.env.GOOGLE_VERIFICATION_CODE },
};

export const viewport: Viewport = { themeColor: '#131416' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={redHat.variable} lang="en">
      <body className="font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData(en)).replace(/</g, '\\u003c'),
          }}
          type="application/ld+json"
        />
        <div className="mx-auto max-w-310 px-5 desk:px-8">
          <Header nav={en.nav} />
          <main>{children}</main>
          <Footer text={en.footer} />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
