import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  public: 'public',
  server: {
    port: 5173,
    host: '0.0.0.0',
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    minify: 'terser'
  },
  optimizeDeps: {
    include: ['uuid']
  }
});
