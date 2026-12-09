import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;

// Site multi-pages : Vite produit un bundle JS par page HTML,
// et un chunk partagé pour le code commun (API, composants, stockage).
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        search: resolve(root, 'search.html'),
        movie: resolve(root, 'movie.html'),
      },
    },
  },
});
