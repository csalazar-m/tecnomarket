import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración de Vite.
// base: './' genera rutas relativas en el build, requisito para que la app
// funcione dentro de Cordova (Android) además de en Netlify.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1200
  },
  server: {
    port: 5173,
    open: true
  }
});
