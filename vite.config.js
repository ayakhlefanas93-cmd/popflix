import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;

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
