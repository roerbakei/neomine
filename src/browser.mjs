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

const select2 = new URL('./node_modules/select2/dist/', import.meta.url).pathname;

export async function openTagSelect(page) {
  await page.addStyleTag({ path: select2 + 'css/select2.css' });
  await page.addScriptTag({ path: select2 + 'js/select2.js' });
  await page.evaluate(() => {
    const field = document.createElement('p');
    field.innerHTML = '<label>Tags</label><select id="issue_tag_list" multiple style="width: 100%"><option selected>containers-team</option><option>idea</option><option>triage-infra</option><option disabled>archived</option></select>';
    document.querySelector('#all_attributes').append(field);
    window.jQuery('#issue_tag_list').select2({ tags: true, width: 'style' }).select2('open');
  });
  await page.waitForSelector('.select2-results__option');
}
