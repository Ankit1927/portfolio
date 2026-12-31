import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// served from https://ankit1927.github.io/portfolio/
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
});
