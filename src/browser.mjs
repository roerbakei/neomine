import { chromium } from 'playwright';

export const BASE = process.env.NEOMINE_URL || 'http://127.0.0.1:3077';

export async function session({ mode, light = 'light', dark = 'dark', viewport = { width: 1440, height: 900 } } = {}) {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport, colorScheme: mode === 'dark' ? 'dark' : 'light' });
  await context.addInitScript(([mode, light, dark]) => {
    if (mode) localStorage.setItem('neomine', mode);
    localStorage.setItem('neomine-light', light);
    localStorage.setItem('neomine-dark', dark);
  }, [mode, light, dark]);
  // Against a Redmine without the theme (REDMINE_THEME= docker compose up), test the userscript build instead.
  if (process.env.NEOMINE_USERSCRIPT) await context.addInitScript({ path: new URL('../dist/neomine.user.js', import.meta.url).pathname });
  const page = await context.newPage();
  await page.goto(BASE + '/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'preview-admin');
  await page.click('#login-submit');
  await page.waitForURL(url => url.pathname !== '/login');
  return { browser, page };
}
