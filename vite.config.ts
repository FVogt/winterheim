import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Local development keeps base `/`.
 * GitHub Pages builds set VITE_BASE_PATH=/winterheim/
 */
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
});
