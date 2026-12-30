import { defineConfig } from 'astro/config';

const isGhPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isGhPages ? 'https://krsna110.github.io' : undefined,
  base: isGhPages ? '/adgrowtech-pitch-proposal' : '/',
  output: 'static',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
