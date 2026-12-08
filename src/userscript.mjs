// Builds dist/neomine.user.js: the theme as a userscript, for people whose Redmine does not run Neomine.
// Run it with `docker compose -f compose.userscript.yaml run --rm build`, or `node src/userscript.mjs`.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, chownSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const out = new URL('dist/neomine.user.js', root);
const repo = process.env.NEOMINE_REPO || 'roerbakei/neomine';
const raw = `https://github.com/${repo}/raw/main/dist/neomine.user.js`;

// Redmine already loads its own application.css, so the theme's import of it is dropped.
const css = readFileSync(new URL('stylesheets/application.css', root), 'utf8')
  .replace(/^@import url\(\.\.\/\.\.\/application\.css\);\s*/, '');
const js = readFileSync(new URL('javascripts/theme.js', root), 'utf8');

const header = version => `// ==UserScript==
// @name         Neomine
// @namespace    https://github.com/roerbakei/neomine
// @version      ${version}
// @description  A modern theme for Redmine 6, as a userscript. Add your Redmine's address as a match pattern in your userscript manager.
// @author       roerbakei
// @license      MIT
// @homepageURL  https://github.com/${repo}
// @supportURL   https://github.com/${repo}/issues
// @updateURL    ${raw}
// @downloadURL  ${raw}
// @match        https://redmine.example/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
`;

const body = `
// Generated from stylesheets/application.css and javascripts/theme.js by src/userscript.mjs. Do not edit.

(function () {
// The theme script reads document.documentElement as it starts, so everything waits until there is one.
function start() {
  var style = document.createElement('style');
  style.id = 'neomine-userscript';
  style.textContent = ${JSON.stringify(css)};
  document.documentElement.append(style);

  // Redmine loads a theme's stylesheet in place of its own application.css, before responsive.css and plugin styles.
  // Put this style in that same place, so the cascade is the same as with the theme installed.
  function place() {
    var application = document.querySelector('link[rel="stylesheet"][href*="/application"]');
    if (application) {
      if (application.nextElementSibling !== style) application.after(style);
    } else if (document.head && style.parentNode !== document.head) {
      document.head.append(style);
    }
  }
  var observer = new MutationObserver(place);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', function () {
    observer.disconnect();
    place();
  });

${js.trimEnd()}
}

if (document.documentElement) {
  start();
} else {
  new MutationObserver(function (records, observer) {
    if (!document.documentElement) return;
    observer.disconnect();
    start();
  }).observe(document, { childList: true });
}
})();
`;

// A new version only when the output changes, so userscript managers update only when there is something new.
const previous = existsSync(out) ? readFileSync(out, 'utf8') : '';
const unversioned = text => text.replace(/^\/\/ @version .*$/m, '');
let version = previous.match(/^\/\/ @version +(\S+)$/m)?.[1];
if (!version || unversioned(previous) !== unversioned(header('') + body)) {
  const now = new Date();
  version = [now.getUTCFullYear(), now.getUTCMonth() + 1, now.getUTCDate(), now.getUTCHours() * 100 + now.getUTCMinutes()].join('.');
}

const dist = new URL('dist/', root);
mkdirSync(dist, { recursive: true });
writeFileSync(out, header(version) + body);
// In a container the script runs as root: give the output to whoever owns the checkout.
if (process.getuid?.() === 0) {
  const { uid, gid } = statSync(root);
  chownSync(dist, uid, gid);
  chownSync(out, uid, gid);
}
console.log(`dist/neomine.user.js ${version}`);
