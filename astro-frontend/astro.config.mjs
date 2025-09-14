import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import { loadEnv } from 'vite';

const { PUBLIC_STRAPI_URL } = loadEnv(process.env.NODE_ENV, process.cwd(), '');

export default defineConfig({
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    })
  ],
  output: 'static',
  build: {
    format: 'directory'
  },
  server: {
    port: 3002,
    host: true
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: true
    }
  },
  vite: {
    define: {
      'process.env.PUBLIC_STRAPI_URL': JSON.stringify(PUBLIC_STRAPI_URL || 'http://localhost:1338')
    }
  }
});