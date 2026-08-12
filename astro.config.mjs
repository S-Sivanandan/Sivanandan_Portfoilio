import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // GitHub Pages configuration
  site: 'https://s-sivanandan.github.io',
  base: '/',
  
  integrations: [tailwind()],
  
  output: 'static',
  
  // Enable strict mode for better development experience
  vite: {
    ssr: {
      external: ['svgo']
    }
  }
});
