import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// One screenshot per story in the White and Gray 100 themes at desktop width,
// and in the White theme at the small breakpoint (QA-002).
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as {
  entries: Record<string, { id: string; type: string }>;
};
const stories = Object.values(index.entries)
  .filter((entry) => entry.type === 'story')
  .map((entry) => entry.id);

const runs = [
  { name: 'white', theme: 'white', width: 1280 },
  { name: 'g100', theme: 'g100', width: 1280 },
  { name: 'white-sm', theme: 'white', width: 375 },
];

for (const run of runs) {
  test.describe(run.name, () => {
    test.use({ viewport: { width: run.width, height: 800 } });
    for (const id of stories) {
      test(id, async ({ page }) => {
        await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=theme:${run.theme}`);
        await page.locator('#storybook-root > *').first().waitFor();
        await page.evaluate(() => document.fonts.ready);
        // Graphs (CMP-048, CMP-049) are laid out by ELK after the first render.
        await page.waitForFunction(() => !document.querySelector('.dt--graph__scroller[aria-busy="true"]'), undefined, { timeout: 10000 });
        // A graph that failed to lay out shows an error instead of the map; that must fail the run, not become a baseline.
        await expect(page.locator('.dt--graph__error')).toHaveCount(0);
        await expect(page).toHaveScreenshot(`${id}--${run.name}.png`, { fullPage: true });
        if (id === 'preview-command-palette--default') {
          // The default story starts closed, so the opened palette gets its own screenshot. The playground starts open.
          await page
            .getByRole('button', { name: /search or run a command/i })
            .first()
            .click();
          await page.getByRole('dialog').waitFor();
          await expect(page).toHaveScreenshot(`${id}--${run.name}--open.png`, { fullPage: true });
        }
      });
    }
  });
}
