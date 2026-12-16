import type { StorybookConfig } from '@storybook/react-vite';

// Storybook for @dtrust/react, the reference implementation. The design lead reviews each component here
// against its specification in docs/10-components, in all four themes (ENG-001, CON-003).
const config: StorybookConfig = {
  stories: ['../packages/react/src/stories/*.stories.tsx'],
  addons: ['@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  core: { disableTelemetry: true },
  // elkjs is imported on demand by the graph components (CMP-048, CMP-049). Listing it here makes Vite bundle it when the
  // server starts, so the first graph story does not hit an outdated dependency and stay on its skeleton.
  viteFinal: (vite) => ({ ...vite, optimizeDeps: { ...vite.optimizeDeps, include: [...(vite.optimizeDeps?.include ?? []), 'elkjs/lib/elk.bundled.js'] } }),
};

export default config;
