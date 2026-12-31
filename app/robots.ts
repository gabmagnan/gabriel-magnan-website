import { BASE_URL } from '@/env-constants';
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // General web crawlers
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      // Google Search
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - OpenAI (ChatGPT)
      {
        userAgent: 'GPTBot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Google Extended (Bard/Gemini AI training)
      {
        userAgent: 'Google-Extended',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Anthropic (Claude)
      {
        userAgent: 'anthropic-ai',
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Common Crawl
      {
        userAgent: 'CCBot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Perplexity
      {
        userAgent: 'PerplexityBot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Cohere
      {
        userAgent: 'cohere-ai',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Meta (Facebook AI)
      {
        userAgent: 'FacebookBot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Apple Intelligence
      {
        userAgent: 'Applebot-Extended',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Amazon
      {
        userAgent: 'Amazonbot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - ByteDance (TikTok)
      {
        userAgent: 'Bytespider',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Image analysis
      {
        userAgent: 'ImagesiftBot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI Bots - Diffbot
      {
        userAgent: 'Diffbot',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
