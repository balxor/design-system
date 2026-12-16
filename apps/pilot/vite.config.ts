import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths, so the built page works from any folder or host.
// elkjs is bundled at server start for the same reason as in Storybook (.storybook/main.ts).
export default defineConfig({ base: './', plugins: [react()], build: { outDir: 'dist', emptyOutDir: true }, optimizeDeps: { include: ['elkjs/lib/elk.bundled.js'] } });
