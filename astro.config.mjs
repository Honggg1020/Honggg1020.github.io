import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { base, origin } from './src/config/deployment.mjs';
import { markdownProcessor } from './src/lib/markdown.mjs';

export default defineConfig({
  site: origin,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (path) => !path.endsWith('/404/') && !path.endsWith('/404.html') })],
  markdown: { syntaxHighlight: false, processor: markdownProcessor(base) },
  vite: { build: { assetsInlineLimit: 0 } },
});
