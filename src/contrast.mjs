import AxeBuilder from '@axe-core/playwright';
import { BASE, session } from './browser.mjs';

const PAGES = ['/projects/atlas', '/projects/atlas/issues', '/issues/1', '/issues/1/edit', '/projects/atlas/wiki',
  '/projects/atlas-api/roadmap', '/projects/atlas/issues/gantt', '/projects/atlas/issues/calendar',
  '/projects/atlas/activity', '/projects/atlas/boards', '/projects/atlas-api/repository',
  '/projects/atlas-api/repository/atlas-api/entry/lib/oidc/discovery.rb',
  '/projects/atlas-api/repository/atlas-api/annotate/lib/oidc/discovery.rb',
  '/projects/atlas-api/repository/atlas-api/revisions/main/diff', '/attachments/2', '/projects/atlas/wiki/Wiki/diff',
  '/my/page', '/admin/projects'];

const { browser, page } = await session();
const failures = [];
try {
  await page.goto(BASE + PAGES[0]);
  const themes = await page.$$eval('#theme-picker option', options => options.map(option => option.value));
  for (const theme of themes) {
    for (const path of PAGES) {
      await page.goto(BASE + path);
      await page.selectOption('#theme-picker', theme);
      const { violations } = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
      for (const node of violations.flatMap(violation => violation.nodes)) {
        const { contrastRatio, expectedContrastRatio } = node.any[0].data;
        failures.push(`${theme} ${path} ${node.target.join(" ")}: ${contrastRatio} < ${expectedContrastRatio} [${node.any[0].data.fgColor} on ${node.any[0].data.bgColor}]`);
      }
    }
  }
} finally {
  await browser.close();
}
console.log(failures.join('\n') || 'ok');
process.exitCode = failures.length ? 1 : 0;
