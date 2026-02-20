import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://goedeacupunctuur.nl';
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: [],
      },
      {
        userAgent: 'GPTBot',
        allow: ['/'],
        disallow: [],
      },
      {
        userAgent: 'ChatGPT-User',
        allow: ['/'],
        disallow: [],
      },
      {
        userAgent: 'Google-Extended',
        allow: ['/'],
        disallow: [],
      },
      {
        userAgent: 'Anthropic-AI',
        allow: ['/'],
        disallow: [],
      },
      {
        userAgent: 'Claude-Web',
        allow: ['/'],
        disallow: [],
      },
      {
        userAgent: 'PerplexityBot',
        allow: ['/'],
        disallow: [],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
