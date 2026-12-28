// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import svg from '@mhaadi/svg/astro/integration';
import sitemap from '@astrojs/sitemap';
import pruneCss from './integrations/prune-css';
export default defineConfig({
  output: 'static',
  site: 'https://mhaadi.dev',
  // one round trip to first paint: the css arrives with the html
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // lightningcss minifies media queries into range syntax ((width>=40rem)),
      // which Safari < 16.4 can't parse — every breakpoint dies on old iOS.
      // esbuild keeps plain max-width/min-width queries.
      cssMinify: 'esbuild',
    },
  },
  integrations: [sitemap(), svg({ dirs: ['src/icons'] }), pruneCss()],
});
