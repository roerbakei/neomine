import assert from 'node:assert/strict';
import { BASE, session } from './browser.mjs';

const { browser, page } = await session({ mode: 'dark', dark: 'dracula' });
try {
  await page.goto(BASE + '/issues/5/edit');
  const theme = () => page.evaluate(() => [document.documentElement.dataset.theme, document.documentElement.dataset.scheme]);
  assert.deepEqual(await theme(), ['dracula', 'dark']);

  await page.click('#theme-switch');
  assert.equal(await page.getAttribute('#theme-switch', 'aria-label'), 'Appearance: follows your system');
  await page.click('#theme-switch');
  assert.deepEqual(await theme(), ['light', 'light']);
  await page.click('#theme-switch');
  assert.deepEqual(await theme(), ['dracula', 'dark']);

  await page.selectOption('#theme-picker', 'catppuccin-latte');
  assert.deepEqual(await theme(), ['catppuccin-latte', 'light']);

  await page.click('#issue_assigned_to_id');
  await page.keyboard.type('pee');
  const matches = await page.$$eval('#select-search li[role="option"]', items => items.map(item => item.innerHTML));
  assert.deepEqual(matches, ['Lena <mark>Pee</mark>ters']);
  await page.keyboard.press('Enter');
  assert.equal(await page.$eval('#issue_assigned_to_id', select => select.selectedOptions[0].text), 'Lena Peeters');
  assert.equal(await page.$('#select-search'), null);

  await page.goto(BASE + '/projects/atlas/wiki');
  const releases = page.locator('div.wiki table', { hasText: 'Issues closed' });
  const versions = () => releases.locator('tbody tr td:first-child').allTextContents();
  await releases.getByRole('button', { name: 'Issues closed' }).click();
  assert.deepEqual(await versions(), ['1.2', '1.4', '1.3']);
  await releases.getByRole('button', { name: 'Issues closed' }).click();
  assert.deepEqual(await versions(), ['1.3', '1.4', '1.2']);
  await releases.getByRole('button', { name: 'Released' }).click();
  assert.deepEqual(await versions(), ['1.2', '1.3', '1.4']);
  await releases.getByRole('button', { name: 'Size (MB)' }).click();
  assert.deepEqual(await versions(), ['1.2', '1.3', '1.4']);
  assert.equal(await releases.locator('th[aria-sort]').getAttribute('aria-sort'), 'ascending');

  console.log('ok');
} finally {
  await browser.close();
}
