// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Cambia esto por tu dominio real cuando lo tengas (mejora SEO y sitemap).
  site: 'https://aprendiendodereligiones.com',

  integrations: [sitemap()],

  // Sitio 100% estático: solo HTML/CSS/JS. Perfecto para Hostinger.
  output: 'static',

  build: {
    // Genera /blog/mi-post/index.html -> URLs limpias sin extensión.
    format: 'directory',
  },

  trailingSlash: 'always',
});
