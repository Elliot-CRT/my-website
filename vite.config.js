
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        projects: fileURLToPath(new URL('./projects/index.html', import.meta.url)),
        'two-face': fileURLToPath(new URL('./projects/two-face/index.html', import.meta.url)),
        'lumi-grid': fileURLToPath(new URL('./projects/lumi-grid/index.html', import.meta.url)),
        'steampunk-stool': fileURLToPath(new URL('./projects/steampunk-stool/index.html', import.meta.url)),
        'plunder-board': fileURLToPath(new URL('./projects/plunder-board/index.html', import.meta.url)),
        'mayo': fileURLToPath(new URL('./projects/mayo/index.html', import.meta.url)),
        'transformer': fileURLToPath(new URL('./projects/transformer/index.html', import.meta.url)),
      },
    },
  },
});
