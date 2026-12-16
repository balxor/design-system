// Runs the visual regression tests in the pinned Playwright container, so that
// screenshots match the Linux baselines on every machine (QA-002).
// Usage: node tests/vrt/run.mjs [extra playwright arguments]
import { spawnSync } from 'node:child_process';

const image = 'mcr.microsoft.com/playwright:v1.66.0-noble';
const args = ['run', '--rm', '--ipc=host', '-v', `${process.cwd()}:/work`, '-w', '/work', image, 'npx', 'playwright', 'test', ...process.argv.slice(2)];
const result = spawnSync('docker', args, { stdio: 'inherit' });
process.exit(result.status ?? 1);
