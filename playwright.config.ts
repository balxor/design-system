import { defineConfig } from '@playwright/test';

// Visual regression tests (QA-002). Baselines are Linux screenshots taken in the
// Playwright container, so run them with `npm run vrt`, which uses that container.
export default defineConfig({
  testDir: 'tests/vrt',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  fullyParallel: true,
  workers: 4,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'vrt-report' }]],
  outputDir: 'vrt-results',
  expect: {
    toHaveScreenshot: { animations: 'disabled', caret: 'hide', maxDiffPixels: 0 },
  },
  use: {
    baseURL: 'http://127.0.0.1:6010',
    browserName: 'chromium',
  },
  webServer: {
    command: 'node tests/vrt/serve.mjs storybook-static 6010',
    url: 'http://127.0.0.1:6010/index.json',
    reuseExistingServer: false,
  },
});
