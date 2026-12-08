import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// Octo's clips, stills and fonts, copied from the Hey ACKO app's assets/.
const assets = fileURLToPath(new URL('./octo-assets', import.meta.url));

// Browsers refuse module scripts on file:// pages, so the build is one
// plain deferred script. That lets dist/index.html open with a double-click.
const classicScript = (): Plugin => ({
  name: 'classic-script',
  apply: 'build',
  transformIndexHtml: (html) => html.replace(/<script type="module" crossorigin/g, '<script defer'),
});

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), classicScript()],
  resolve: { alias: { '@assets': assets } },
  // Asset URLs are written as plain "./assets/…" paths, read against
  // index.html, instead of being worked out at runtime from the script's
  // address (which broke images when the page was opened from disk).
  experimental: {
    renderBuiltUrl: (filename, { hostType }) =>
      hostType === 'js' ? { runtime: JSON.stringify(`./${filename}`) } : `./${filename}`,
  },
  build: {
    modulePreload: false,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
});
