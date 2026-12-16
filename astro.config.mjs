import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const legacyRedirectsList = require('./src/data/legacyRedirects.js');

const redirects = Object.fromEntries(
  legacyRedirectsList.map(({ from, to }) => [from, to])
);

redirects['/m/minimum-vable-product'] = '/minimum-viable-product';
redirects['/m/mobile-first-design'] = '/mobile-first-design';
redirects['/u/ux-companion'] = '/';

export default defineConfig({
  site: 'https://uxterm.amanmittal.me',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) => !legacyRedirectsList.some((r) => page.endsWith(r.from)),
    }),
  ],
  redirects,
});
