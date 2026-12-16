import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';

const require = createRequire(import.meta.url);
const legacyRedirectsList = require('./src/data/legacyRedirects.js');

const redirects = Object.fromEntries(
  legacyRedirectsList.map(({ from, to }) => [from, to])
);

redirects['/m/minimum-vable-product'] = '/minimum-viable-product';
redirects['/m/mobile-first-design'] = '/mobile-first-design';
redirects['/u/ux-companion'] = '/';
redirects['/get-started'] = '/';
redirects['/search'] = '/';

// Addresses Netlify needs but Astro can't serve itself: the old one had a space and a capital in it.
const onlyOnNetlify = {
  '/m/mobile-First%20Design': '/mobile-first-design',
  '/sitemap.xml': '/sitemap-index.xml',
};

// Writes every old address to dist/_redirects, so Netlify answers with a real 301.
const netlifyRedirects = {
  name: 'netlify-redirects',
  hooks: {
    'astro:build:done': ({ dir }) =>
      writeFile(
        new URL('_redirects', dir),
        Object.entries({ ...redirects, ...onlyOnNetlify })
          .map(([from, to]) => `${from} ${to} 301\n`)
          .join('')
      ),
  },
};

export default defineConfig({
  site: 'https://uxterm.amanmittal.me',
  output: 'static',
  trailingSlash: 'never',
  build: {
    // /hicks-law.html, not /hicks-law/index.html: Netlify would add a slash to the address.
    format: 'file',
    // Old addresses are handled by dist/_redirects instead of pages that refresh themselves.
    redirects: false,
  },
  integrations: [
    react(),
    mdx(),
    sitemap(),
    netlifyRedirects,
  ],
  redirects,
});
