import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base so the built site works on GitHub Pages or any sub-folder.
  base: './',
  worker: { format: 'es' },
  optimizeDeps: { exclude: ['@huggingface/transformers', 'occt-import-js'] },
  build: { target: 'es2022', chunkSizeWarningLimit: 4000 },
});
