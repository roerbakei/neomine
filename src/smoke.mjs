import assert from 'node:assert/strict';
import { BASE, session } from './browser.mjs';

const { browser, page } = await session({ mode: 'dark', dark: 'dracula' });
try {
  await page.goto(BASE + '/issues/5/edit');
  const theme = () => page.evaluate(() => [document.documentElement.dataset.theme, document.documentElement.dataset.scheme]);
  assert.deepEqual(await theme(), ['dracula', 'dark']);

  await page.click('#theme-switch');
  assert.equal(await page.getAttribute('#theme-switch', 'title'), 'Appearance: follows your system');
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

  console.log('ok');
} finally {
  await browser.close();
}
