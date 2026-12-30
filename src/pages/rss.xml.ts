import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { profile } from '../config/site';
import { getPosts, urlOf, href } from '../lib/content';

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: profile.name + ' — Research & Write-ups',
    description: profile.description,
    site: new URL(href('/'), site),
    customData: '<language>ko-KR</language>',
    items: (await getPosts()).map((p) => ({
      title: p.data.title,
      description: p.data.description,
      link: new URL(urlOf(p), site).href,
      pubDate: p.data.date,
      categories: [p.data.category, ...p.data.tags],
    })),
  });
