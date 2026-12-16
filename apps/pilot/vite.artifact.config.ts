import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Build for the hosted preview: the page bundles only DTrust code. React, the icons and the
// IBM Plex fonts load from cdn.jsdelivr.net at the exact versions in package-lock.json.
const CDN = 'https://cdn.jsdelivr.net/npm';
const imports = {
  react: `${CDN}/react@19.3.1/+esm`,
  'react/jsx-runtime': `${CDN}/react@19.3.1/jsx-runtime/+esm`,
  'react-dom/client': `${CDN}/react-dom@19.3.1/client/+esm`,
  'lucide-react': `${CDN}/lucide-react@1.92.0/+esm`,
};
const fonts = [
  ...['300', '400', '600'].map((w) => `${CDN}/@fontsource/ibm-plex-sans@5.3.1/latin-${w}.css`),
  `${CDN}/@fontsource/ibm-plex-mono@5.3.2/latin-400.css`,
];

const cdnHead = (): Plugin => ({
  name: 'dtrust-cdn-head',
  transformIndexHtml: () => [
    { tag: 'script', attrs: { type: 'importmap' }, children: JSON.stringify({ imports }), injectTo: 'head-prepend' },
    ...fonts.map((href) => ({ tag: 'link', attrs: { rel: 'stylesheet', href }, injectTo: 'head' as const })),
  ],
});

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [react(), cdnHead()],
  resolve: { alias: [{ find: /^@fontsource\/.*\.css$/, replacement: fileURLToPath(new URL('./empty.css', import.meta.url)) }] },
  build: { outDir: 'dist-artifact', emptyOutDir: true, rollupOptions: { external: Object.keys(imports) } },
});
