// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://eleonoramesa.vercel.app',
  output: 'static',
  // The Links page was folded into Resume; keep old links working.
  redirects: { '/links': '/resume' },
  adapter: vercel(),
});
