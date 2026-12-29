import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rolldownOptions: {
      input: {
        main: 'index.html',
        courses: 'courses.html',
        course: 'courseopenpage.html',
        about: 'about.html',
        pricing: 'pricing.html',
        contact: 'contact.html',
      },
    },
  },
});
