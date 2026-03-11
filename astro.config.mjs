// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
  integrations: [tailwind(), icon({
    // Opciones de configuración para astro-icon (si es necesario)
          iconDir:'heroicons',

  })],
   vite: {
    server: {
      allowedHosts: [
        'localhost',
        '127.0.0.1',
        '.ngrok-free.app', // Permite todos los subdominios de ngrok
        '2d73325ae943.ngrok-free.app' // O específicamente este host
      ]
    }
  }
});