import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  server: { port: 4004, cors: true, headers: { 'Access-Control-Allow-Origin': '*' } },
  build: {
    lib: { entry: './src/main.tsx', formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: { external: ['react', 'react-dom', 'react-dom/client', 'react-router-dom', 'single-spa'] },
  },
});
