import { defineConfig } from 'vite';

// base './' keeps the build portable for GitHub Pages project sites.
export default defineConfig({
  base: './',
  build: { target: 'es2022', sourcemap: true },
});
