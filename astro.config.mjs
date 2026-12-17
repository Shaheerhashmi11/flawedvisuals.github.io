// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://flawedvisuals.com',
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Never inline scripts/assets: CSP is script-src 'self', so inline
      // module scripts would be blocked in production.
      assetsInlineLimit: 0,
    },
  },
});
