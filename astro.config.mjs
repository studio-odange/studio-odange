import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://studio-odange.github.io',
  base: process.env.GITHUB_PAGES === 'true' ? '/studio-odange' : '/',
});
