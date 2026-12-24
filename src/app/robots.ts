import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

const PRIVE = ['/beheer', '/mijn-vermelding/', '/vl/mijn-vermelding/', '/de/mijn-vermelding/', '/fr/mijn-vermelding/', '/plaatsen/', '/api/', '/*?praktijk=', '/*?zaak=', '/*?plaats='];
/** AI-zoekmachines en assistenten zijn welkom: zo wordt de gids ook in hun antwoorden gevonden. */
const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'MistralAI-User', 'DuckAssistBot', 'CCBot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: PRIVE }, { userAgent: AI, allow: '/', disallow: PRIVE }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
