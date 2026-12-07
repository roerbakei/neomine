import { mkdir } from 'node:fs/promises';
import { BASE, session } from './browser.mjs';

const OUT = new URL('../.github/screenshots/', import.meta.url).pathname;
await mkdir(OUT, { recursive: true });

async function shot(name, options, path, prepare) {
  const { browser, page } = await session(options);
  try {
    await page.goto(BASE + path);
    if (prepare) await prepare(page);
    await page.waitForTimeout(300);
    await page.screenshot({ path: OUT + name + '.png' });
  } finally {
    await browser.close();
  }
}

await shot('issue-light', { mode: 'light' }, '/issues/1');
await shot('issue-dark', { mode: 'dark' }, '/issues/1');
await shot('history-dark', { mode: 'dark' }, '/issues/1', page => page.locator('#history').scrollIntoViewIfNeeded());
await shot('issues-light', { mode: 'light' }, '/projects/atlas/issues');
await shot('themes-dracula', { mode: 'dark', dark: 'dracula' }, '/projects/atlas/issues', page => page.click('#theme-picker'));
await shot('roadmap-nord', { mode: 'dark', dark: 'nord' }, '/projects/atlas-api/roadmap');
await shot('search-select', { mode: 'light', light: 'solarized-light' }, '/issues/5/edit', async page => {
  await page.click('#issue_assigned_to_id');
  await page.keyboard.type('ee');
});
console.log('written to ' + OUT);
