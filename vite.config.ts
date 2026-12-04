import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the game also works from a sub-folder such as GitHub Pages.
  base: './',
  plugins: [react(), tailwindcss()],
});
