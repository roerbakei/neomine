// ==UserScript==
// @name         Neomine
// @namespace    https://github.com/roerbakei/neomine
// @version      2026.12.16.1427
// @description  A modern theme for Redmine 6, as a userscript. Add your Redmine's address as a match pattern in your userscript manager.
// @author       roerbakei
// @license      MIT
// @homepageURL  https://github.com/roerbakei/neomine
// @supportURL   https://github.com/roerbakei/neomine/issues
// @updateURL    https://github.com/roerbakei/neomine/raw/main/dist/neomine.user.js
// @downloadURL  https://github.com/roerbakei/neomine/raw/main/dist/neomine.user.js
// @match        https://redmine.example/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

// Generated from stylesheets/application.css and javascripts/theme.js by src/userscript.mjs. Do not edit.

(function () {
// The theme script reads document.documentElement as it starts, so everything waits until there is one.
function start() {
  var style = document.createElement('style');
  style.id = 'neomine-userscript';
  style.textContent = ":root, [data-theme=\"light\"] {\n  --chrome: #263f5a;\n  --chrome-raised: #32516f;\n  --chrome-text: #eef3f8;\n  --chrome-muted: #a8bccf;\n  --ground: #e9edf2;\n  --sheet: #ffffff;\n  --sunken: #f5f7fa;\n  --overlay: #ffffff;\n  --line: #e2e7ed;\n  --line-strong: #cbd4de;\n  --text: #1b2733;\n  --text-2: #445261;\n  --muted: #5b6876;\n  --faint: #98a5b3;\n  --accent: #1a6fae;\n  --accent-text: #ffffff;\n  --danger: #c0352f;\n  --success: #1d7a45;\n  --warning: #9a6408;\n  --status-progress: #7353c9;\n  color-scheme: light;\n  --chrome-line: rgb(255 255 255 / 0.12);\n  --mix: 12%;\n  --accent-hover: color-mix(in srgb, var(--accent) 80%, var(--text));\n  --accent-soft: color-mix(in srgb, var(--accent) var(--mix), var(--sheet));\n  --row-hover: color-mix(in srgb, var(--accent) 5%, var(--sheet));\n  --danger-soft: color-mix(in srgb, var(--danger) var(--mix), var(--sheet));\n  --success-soft: color-mix(in srgb, var(--success) var(--mix), var(--sheet));\n  --warning-soft: color-mix(in srgb, var(--warning) var(--mix), var(--sheet));\n  --mark: #fff1b8;\n  --code: var(--sunken);\n  --focus: 0 0 0 3px color-mix(in srgb, var(--accent) 30%, transparent);\n  --issue-tint: var(--sheet);\n  --danger-ink: color-mix(in srgb, var(--danger) 60%, var(--text));\n  --warning-ink: color-mix(in srgb, var(--warning) 60%, var(--text));\n  --issue: color-mix(in srgb, var(--issue-tint) 9%, var(--sheet));\n  --issue-sunken: color-mix(in srgb, var(--issue-tint) 9%, var(--sunken));\n  --issue-line: color-mix(in srgb, var(--issue-tint) 22%, var(--line));\n  --shadow-sheet: 0 1px 2px rgb(16 32 51 / 0.07), 0 6px 20px rgb(16 32 51 / 0.07);\n  --shadow-card: 0 1px 2px rgb(16 32 51 / 0.07), 0 2px 8px rgb(16 32 51 / 0.05);\n  --shadow-overlay: 0 2px 6px rgb(16 32 51 / 0.08), 0 12px 32px rgb(16 32 51 / 0.16);\n  --chevron: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7a8a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\");\n  --radius: 6px;\n  --radius-sheet: 10px;\n  --fonts-main: \"Noto Sans\", system-ui, sans-serif;\n  --fonts-mono: ui-monospace, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace;\n}\n\n:root[data-scheme=\"dark\"] {\n  color-scheme: dark;\n  --chrome-line: rgb(255 255 255 / 0.08);\n  --mix: 22%;\n  --issue: color-mix(in srgb, var(--issue-tint) 5%, var(--sheet));\n  --issue-sunken: color-mix(in srgb, var(--issue-tint) 5%, var(--sunken));\n  --mark: color-mix(in srgb, var(--warning) 30%, var(--sheet));\n  --shadow-sheet: 0 0 0 1px rgb(255 255 255 / 0.04), 0 6px 24px rgb(0 0 0 / 0.35);\n  --shadow-card: 0 0 0 1px rgb(255 255 255 / 0.05), 0 2px 10px rgb(0 0 0 / 0.3);\n  --shadow-overlay: 0 0 0 1px rgb(255 255 255 / 0.06), 0 14px 36px rgb(0 0 0 / 0.55);\n  --chevron: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%238d9cad' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\");\n  --icon-filter: invert(0.85);\n}\n\n:root:not([data-theme]), :root[data-theme=\"light\"] {\n  --issue: color-mix(in srgb, #ffe14d 16%, var(--sheet));\n  --issue-sunken: color-mix(in srgb, #c9a400 10%, var(--issue));\n  --issue-line: color-mix(in srgb, #c9a400 22%, var(--issue));\n}\n\n[data-theme=\"dark\"] {\n  --chrome: #0d131b;\n  --chrome-raised: #1b2634;\n  --chrome-text: #e3e9f0;\n  --chrome-muted: #8d9cad;\n  --ground: #121922;\n  --sheet: #1a2330;\n  --sunken: #151d28;\n  --overlay: #212c3b;\n  --line: #2a3646;\n  --line-strong: #3a485a;\n  --text: #e3e9f0;\n  --text-2: #bcc7d3;\n  --muted: #8d9cad;\n  --faint: #66768a;\n  --accent: #5aa4e6;\n  --accent-text: #0d1620;\n  --danger: #f07a72;\n  --success: #5fc68c;\n  --warning: #e3ac4f;\n  --status-progress: #a58cf0;\n  --issue-tint: var(--accent);\n}\n\n[data-theme=\"solarized-light\"] {\n  --chrome: #073642;\n  --chrome-raised: #0e4553;\n  --chrome-text: #eee8d5;\n  --chrome-muted: #93a1a1;\n  --ground: #eee8d5;\n  --sheet: #fdf6e3;\n  --sunken: #f6efdb;\n  --overlay: #fdf6e3;\n  --line: #e6dfca;\n  --line-strong: #d3cbb4;\n  --text: #073642;\n  --text-2: #3e5158;\n  --muted: #4e636a;\n  --faint: #93a1a1;\n  --accent: #1b6699;\n  --accent-text: #fdf6e3;\n  --danger: #c02a27;\n  --success: #5c6b00;\n  --warning: #b03f0f;\n  --status-progress: #5a5fb0;\n  --issue-tint: #b58900;\n}\n\n[data-theme=\"catppuccin-latte\"] {\n  --chrome: #4c4f69;\n  --chrome-raised: #5c5f77;\n  --chrome-text: #eff1f5;\n  --chrome-muted: #dce0e8;\n  --ground: #dce0e8;\n  --sheet: #eff1f5;\n  --sunken: #e6e9ef;\n  --overlay: #eff1f5;\n  --line: #ccd0da;\n  --line-strong: #bcc0cc;\n  --text: #4c4f69;\n  --text-2: #5c5f77;\n  --muted: #565970;\n  --faint: #9ca0b0;\n  --accent: #1a56d0;\n  --accent-text: #eff1f5;\n  --danger: #c00d34;\n  --success: #2f7a1f;\n  --warning: #a3400a;\n  --status-progress: #8839ef;\n  --issue-tint: #7287fd;\n}\n\n[data-theme=\"solarized-dark\"] {\n  --chrome: #00212b;\n  --chrome-raised: #073642;\n  --chrome-text: #eee8d5;\n  --chrome-muted: #93a1a1;\n  --ground: #002b36;\n  --sheet: #073642;\n  --sunken: #04303c;\n  --overlay: #0b3f4c;\n  --line: #12404c;\n  --line-strong: #1f5361;\n  --text: #e4ddc8;\n  --text-2: #c0c7c2;\n  --muted: #93a1a1;\n  --faint: #657b83;\n  --accent: #5fb0e6;\n  --accent-text: #002b36;\n  --danger: #f07a72;\n  --success: #94a91a;\n  --warning: #ee8a5c;\n  --status-progress: #8f93db;\n  --issue-tint: #2aa198;\n}\n\n[data-theme=\"nord\"] {\n  --chrome: #242933;\n  --chrome-raised: #3b4252;\n  --chrome-text: #eceff4;\n  --chrome-muted: #a3adbf;\n  --ground: #2e3440;\n  --sheet: #3b4252;\n  --sunken: #353c4a;\n  --overlay: #434c5e;\n  --line: #434c5e;\n  --line-strong: #4c566a;\n  --text: #eceff4;\n  --text-2: #e5e9f0;\n  --muted: #b3bccc;\n  --faint: #7b88a1;\n  --accent: #93cbdb;\n  --accent-text: #2e3440;\n  --danger: #ea9aa1;\n  --success: #a3be8c;\n  --warning: #ebcb8b;\n  --status-progress: #c9abc3;\n  --issue-tint: #88c0d0;\n}\n\n[data-theme=\"dracula\"] {\n  --chrome: #191a21;\n  --chrome-raised: #343746;\n  --chrome-text: #f8f8f2;\n  --chrome-muted: #a4accd;\n  --ground: #21222c;\n  --sheet: #282a36;\n  --sunken: #232530;\n  --overlay: #343746;\n  --line: #343746;\n  --line-strong: #44475a;\n  --text: #f8f8f2;\n  --text-2: #e2e2dc;\n  --muted: #a4accd;\n  --faint: #6272a4;\n  --accent: #bd93f9;\n  --accent-text: #282a36;\n  --danger: #ff5555;\n  --success: #50fa7b;\n  --warning: #ffb86c;\n  --status-progress: #ff79c6;\n  --issue-tint: #bd93f9;\n}\n\n[data-theme=\"catppuccin-mocha\"] {\n  --chrome: #11111b;\n  --chrome-raised: #313244;\n  --chrome-text: #cdd6f4;\n  --chrome-muted: #a6adc8;\n  --ground: #181825;\n  --sheet: #1e1e2e;\n  --sunken: #1a1a28;\n  --overlay: #313244;\n  --line: #313244;\n  --line-strong: #45475a;\n  --text: #cdd6f4;\n  --text-2: #bac2de;\n  --muted: #a6adc8;\n  --faint: #7f849c;\n  --accent: #89b4fa;\n  --accent-text: #1e1e2e;\n  --danger: #f38ba8;\n  --success: #a6e3a1;\n  --warning: #fab387;\n  --status-progress: #cba6f7;\n  --issue-tint: #cba6f7;\n}\n\nhtml, body { background: var(--ground); }\nbody { color: var(--text); line-height: 1.45; -webkit-font-smoothing: antialiased; }\n#wrapper { background: var(--ground); }\n::selection { background: var(--accent-soft); }\n\nh2, h3, h4, h5, h6, #content h1, #content h2, #content h3, #content h4 { color: var(--text); }\nh2 { font-size: 1.375rem; letter-spacing: -0.01em; }\nh3 { font-size: 1.0625rem; }\nh4 { border-bottom-color: var(--line); }\npre, code { font-family: var(--fonts-mono); }\n\na, a:link, a:visited { color: var(--accent); }\na:hover, a:active { color: var(--accent-hover); text-decoration: underline; text-underline-offset: 2px; }\na.issue.closed, a.issue.closed:link, a.issue.closed:visited,\na.project.closed, a.project.closed:link, a.project.closed:visited,\na.user.locked, a.user.locked:link, a.user.locked:visited { color: var(--faint); }\na.user.user-mention { background: var(--accent-soft); border-radius: 4px; padding: 0 0.2em; }\n:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n:is(#top-menu, #header) :focus-visible { outline-color: var(--chrome-text); }\n\nsvg.icon-svg, :is(a.icon, a.icon-only, span.icon-actions) .icon-svg { stroke: var(--accent); }\n:is(a.icon, a.icon-only, span.icon-actions):hover :is(svg, .icon-svg) { stroke: var(--accent-hover); }\nsvg.icon-svg-filled, :is(a.icon, a.icon-only) .icon-svg-filled { fill: var(--accent); stroke: none; }\n:is(a.icon, a.icon-only):hover .icon-svg-filled { fill: var(--accent-hover); stroke: none; }\nspan.icon-checked:has(:not(a svg.icon-svg)) svg.icon-svg { stroke: var(--success); }\n.reaction-button.readonly .icon-svg { stroke: var(--faint); }\n.reaction-button.readonly .icon-label { color: var(--muted); }\n.icon-error svg.icon-svg { stroke: var(--danger); }\n.icon-warning svg.icon-svg { stroke: var(--warning); }\nsvg.icon-ok { stroke: var(--success); }\n\n#top-menu {\n  background: var(--chrome);\n  color: var(--chrome-muted);\n  font-size: 0.8125rem;\n  padding: 0 24px;\n  line-height: 32px;\n  border-bottom: 1px solid var(--chrome-line);\n}\n#top-menu a { color: var(--chrome-muted); font-weight: 400; margin-right: 18px; }\n#top-menu a:hover { color: var(--chrome-text); text-decoration: none; }\n#top-menu #loggedas { color: var(--chrome-muted); margin-right: 18px; }\n#top-menu #loggedas a { color: var(--chrome-text); margin-right: 0; }\n#top-menu #account li:last-child a { margin-right: 0; }\n#theme-controls { float: right; display: flex; align-items: center; gap: 8px; margin: 4px 0 0 14px; }\n#theme-switch {\n  height: 24px;\n  width: 24px;\n  padding: 0;\n  background: none;\n  border: 0;\n  border-radius: 4px;\n  color: var(--chrome-muted);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n#theme-switch:hover { background: var(--chrome-raised); color: var(--chrome-text); }\n#theme-switch svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }\n#theme-controls .theme-field { position: relative; line-height: 0; }\n#theme-controls .theme-field .theme-swatch { position: absolute; left: 6px; top: 5px; pointer-events: none; }\n#theme-picker {\n  width: 50px;\n  height: 24px;\n  padding: 0;\n  background-color: transparent;\n  background-position: calc(100% - 4px) 50%;\n  border: 1px solid var(--chrome-line);\n  border-radius: 4px;\n  color: transparent;\n}\n#theme-picker option, #theme-picker optgroup { color: var(--text); }\n#theme-picker:hover, #theme-picker.is-searching { background-color: var(--chrome-raised); }\n.theme-swatch {\n  display: inline-block;\n  width: 22px;\n  height: 14px;\n  border-radius: 3px;\n  vertical-align: -2px;\n  background:\n    linear-gradient(var(--chrome) 0 4px, transparent 4px),\n    linear-gradient(90deg, var(--accent) 0 9px, transparent 9px) 4px 7px / 100% 2px no-repeat,\n    linear-gradient(90deg, var(--line-strong) 0 12px, transparent 12px) 4px 10px / 100% 1px no-repeat,\n    var(--sheet);\n  box-shadow: inset 0 0 0 1px rgb(128 128 128 / 0.35);\n}\n#select-search li .theme-swatch { margin-right: 8px; }\n\n#header {\n  background: var(--chrome);\n  color: var(--chrome-text);\n  min-height: 0;\n  padding: 16px 24px 48px;\n}\n#header:not(:has(#main-menu)) { padding-bottom: 18px; }\n#header a { color: var(--chrome-text); }\n#header h1 { font-size: 1.375rem; font-weight: 700; letter-spacing: -0.01em; line-height: 1.3; padding: 0; margin: 0; }\n#header h1 .breadcrumbs { font-size: 0.8125rem; font-weight: 400; color: var(--chrome-muted); line-height: 1.6; }\n#header h1 .breadcrumbs a { color: var(--chrome-muted); }\n#header h1 .breadcrumbs a:hover { color: var(--chrome-text); }\n\n#quick-search { color: var(--chrome-muted); display: flex; align-items: center; gap: 8px; }\n#quick-search form { margin: 0; }\n#quick-search #q,\n#project-jump .drdn-trigger {\n  height: 32px;\n  border: 1px solid var(--chrome-line);\n  border-radius: var(--radius);\n  background-color: var(--chrome-raised);\n  color: var(--chrome-text);\n}\n#quick-search #q { width: 200px; padding: 0 10px; }\n#quick-search #q::placeholder { color: var(--chrome-muted); }\n#quick-search #q:focus { border-color: var(--chrome-muted); box-shadow: none; }\n#quick-search .search-magnifier svg { stroke: var(--chrome-muted); }\n#project-jump.drdn { width: 220px; }\n#project-jump .drdn-trigger {\n  padding: 0 28px 0 10px;\n  line-height: 30px;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23a8bccf' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\");\n  background-position: calc(100% - 8px) 50%;\n  background-repeat: no-repeat;\n}\n#project-jump .drdn.expanded .drdn-trigger, #project-jump.expanded .drdn-trigger { background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23a8bccf' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m18 15-6-6-6 6'/%3E%3C/svg%3E\"); }\n#project-jump .drdn-content { top: 36px; width: 300px; }\n#project-jump .drdn-items > * { color: var(--text) !important; }\n#project-jump .drdn-items > a:hover { background: var(--accent-soft); color: var(--text) !important; }\n\n#main-menu { left: 16px; }\n#main-menu li { margin: 0; }\n#main-menu li a {\n  color: var(--chrome-muted);\n  font-size: 0.875rem;\n  padding: 10px 10px 12px;\n  border-radius: 0;\n  border-bottom: 2px solid transparent;\n}\n#main-menu li a:hover { background: none; color: var(--chrome-text); border-bottom-color: var(--chrome-line); }\n#main-menu li a.selected, #main-menu li a.selected:hover {\n  background: none;\n  color: var(--chrome-text);\n  font-weight: 700;\n  border-bottom-color: var(--accent);\n}\n#main-menu li a.new-object { background: none; }\n#main-menu .menu-children {\n  background: var(--overlay);\n  border: 0;\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-overlay);\n  padding: 4px;\n  width: auto;\n  min-width: 180px;\n}\n#main-menu .menu-children li a { color: var(--text); background: none; border: 0; border-radius: 4px; padding: 6px 10px; }\n#main-menu .menu-children li a:hover { color: var(--text); background: var(--accent-soft); }\n#main-menu .tabs-buttons { background: var(--chrome); border: 0; padding-left: 8px; box-shadow: -12px 0 12px var(--chrome); }\n#main-menu .tabs-buttons button { background-color: var(--chrome-raised); border-color: transparent; }\n\n#main { padding: 24px; gap: 24px; }\n#content {\n  background: var(--sheet);\n  border-radius: var(--radius-sheet);\n  box-shadow: var(--shadow-sheet);\n  padding: 20px 28px 28px;\n  min-width: 0;\n}\n#sidebar {\n  background: none;\n  border: 0;\n  padding: 4px 0 0;\n  color: var(--text-2);\n}\n#sidebar h3 { color: var(--muted); font-size: 0.8125rem; font-weight: 700; margin: 20px 0 6px; padding: 0; }\n#sidebar h3:first-child { margin-top: 0; }\n#sidebar ul li, ul.flat li { line-height: 1.9; }\n#sidebar hr { background: var(--line-strong); margin: 16px 0; }\n#sidebar a.selected { background: var(--sheet); box-shadow: var(--shadow-card); color: var(--accent); border-radius: 4px; padding: 2px 6px; margin-left: -6px; line-height: 1.7; }\n#sidebar a.selected svg.icon-svg { stroke: var(--accent) !important; }\n#sidebar-switch-panel { margin-left: 0; padding-right: 0; }\n#sidebar-switch-button { border-radius: var(--radius); padding-right: 0; min-width: 26px; }\n#sidebar-switch-button:hover { background: var(--line); }\n#sidebar-switch-button svg { stroke: var(--muted); }\n#sidebar .contextual { margin-right: 0; }\n\n#footer { background: none; border: 0; color: var(--muted); font-size: 0.75rem; padding: 0 24px 20px; }\n#footer a { color: var(--muted); }\n\n#content > h2:first-child, #content > .contextual:first-child + h2 { margin-top: 4px; }\n.contextual { color: var(--muted); font-size: 0.8125rem; line-height: 1.9; }\n.contextual a, .contextual a:link, .contextual a:visited { color: var(--text-2); }\n.contextual a:hover { color: var(--accent); text-decoration: none; }\n.contextual a svg.icon-svg { stroke: var(--muted); }\n.contextual a:hover svg.icon-svg { stroke: var(--accent); }\n.contextual > * + * { margin-left: 12px !important; }\np.breadcrumb { color: var(--muted); }\np.subtitle { color: var(--muted); font-style: normal; }\nhr { background: var(--line); }\nblockquote { border-left: 3px solid var(--line-strong); color: var(--text-2); font-style: normal; padding-left: 12px; }\nabbr, span.field-description[title] { border-bottom-color: var(--faint); }\n\n.drdn-content {\n  background: var(--overlay);\n  border: 0;\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-overlay);\n  color: var(--text);\n}\ndiv + .drdn-items { border-top-color: var(--line); }\n.drdn-items > * { border: 0; border-radius: 4px; }\n.drdn-items > span { color: var(--faint); }\n.drdn-items > *:focus { border: 0; outline: 2px solid var(--accent); outline-offset: -2px; }\n.contextual .drdn-content { top: 26px; }\n.contextual .drdn-items { padding: 4px; }\n.contextual .drdn-items > a, .contextual .drdn-items > a:link { color: var(--text); padding: 6px 8px; margin: 0 !important; }\n.contextual .drdn-items > a:hover { color: var(--text); border: 0; background: var(--accent-soft); }\n\ntable.list, .table-list {\n  font-size: 0.8125rem;\n  border-collapse: separate;\n  border-spacing: 0;\n  border-top: 0;\n  border-bottom: 1px solid var(--line);\n  border-radius: 0;\n}\ntable.list th, .table-list-header {\n  background: none;\n  color: var(--muted);\n  font-weight: 700;\n  text-align: left;\n  padding: 8px 10px;\n  background: var(--sunken);\n  border-bottom: 0;\n}\ntable.list th:first-child { border-radius: var(--radius) 0 0 var(--radius); }\ntable.list th:last-child { border-radius: 0 var(--radius) var(--radius) 0; }\ntable.list tbody tr:first-child > td { border-top: 0; }\ntable.list td.tracker { color: var(--text-2); }\n.status-1 { --status: var(--accent); }\n.status-2 { --status: var(--status-progress); }\n.status-3 { --status: var(--success); }\n.status-4 { --status: var(--warning); }\n.status-5 { --status: var(--faint); }\n.status-6 { --status: var(--danger); }\n/* ponytail: dot colours follow Redmine's default status ids; custom statuses fall back to grey */\ntable.list td.status::before, div.issue .attributes .status .value::before {\n  content: \"\";\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  margin-right: 8px;\n  border-radius: 50%;\n  vertical-align: 1px;\n  background: var(--status, var(--faint));\n}\ntr.issue[class*=\"priority-high\"] td.priority, div.issue[class*=\"priority-high\"] .priority .value { color: var(--warning-ink); font-weight: 700; }\ntr.issue.priority-highest td.priority, tr.issue.priority-high2 td.priority,\ndiv.issue.priority-highest .priority .value, div.issue.priority-high2 .priority .value { color: var(--danger-ink); }\ntable.list th a, table.list th a:link, table.list th a:visited { color: var(--muted); }\ntable.list th a:hover { color: var(--text); text-decoration: none; }\ntable.list td {\n  text-align: left;\n  padding: 8px 10px;\n  border-top: 1px solid var(--line);\n  vertical-align: middle;\n}\ntable.list td.id, table.list td.checkbox, table.list th.checkbox { text-align: center; }\ntable.list th.hours, table.list th.estimated_hours, table.list th.spent_hours, table.list th.total_spent_hours,\ntable.list th.total_estimated_hours, table.list th.int, table.list th.float { text-align: right; }\ntable.list td.id { color: var(--muted); }\ntable.list td.checkbox { width: 28px; padding: 0 0 0 8px; }\ntable.list td.buttons { text-align: right; }\ntable.list td.hours, table.list td.estimated_hours, table.list td.spent_hours, table.list td.total_spent_hours,\ntable.list td.total_estimated_hours, table.list td.int, table.list td.float, table.time-entries td.hours { text-align: right; }\ntable.list:is(.issues, .time-entries) :is(th, td):not(.subject, .issue, .comments, .description, .last_notes, .text) { white-space: nowrap; }\ntable.list.issues td.subject { width: 100%; min-width: 14rem; }\ntable.list.time-entries td:is(.issue, .comments) { width: 50%; min-width: 14rem; }\ntable.list td:is(.author, .committed_on, .created_on, .updated_on, .last_message, .reply-count) { text-align: left; }\ntable.list :is(th, td):is(.hours, .estimated_hours, .spent_hours, .total_spent_hours, .total_estimated_hours, .int, .float),\ntable.list.issue-report :is(th, td):not(.name, :first-child) { text-align: right; font-variant-numeric: tabular-nums; }\ntr.changeset td.id a { font-family: var(--fonts-mono); }\ntr.issue td.assigned_to { white-space: nowrap; }\ntable.list td.subject a.issue.closed { color: var(--faint); }\ntable.list tr.overdue:not(.context-menu-selection) td.due_date { color: var(--danger-ink); font-weight: 700; }\ntable.list:not(.odd-even) tbody tr:nth-child(odd), table.list:not(.odd-even) tbody tr:nth-child(even),\n.odd, .even, #issue-changesets div.changeset:nth-child(odd), #issue-changesets div.changeset:nth-child(even) { background: none; }\ntable.list:not(.odd-even) tbody tr:nth-child(odd):hover, table.list:not(.odd-even) tbody tr:nth-child(even):hover,\n.odd:hover, .even:hover, #issue-changesets div.changeset:hover { background: var(--row-hover); }\ntable.list tbody tr.group, table.list tbody tr.group:hover { background: none; }\ntr.group td { background: none; border-bottom: 1px solid var(--line-strong); padding: 18px 10px 8px; }\ntr.group span.name { color: var(--text); }\ntr.group span.count { background: var(--line); color: var(--text-2); }\ntr.group span.totals, tr.group a.toggle-all { color: var(--muted); }\ntr.group span.totals .value { color: var(--text-2); }\ntr.issue.closed td { color: var(--faint); }\ntr.project.closed, tr.project.archived, tr.project.closed a, tr.project.archived a,\ntr.user.locked, tr.user.registered, tr.user.locked a, tr.user.registered a,\ntr.version.closed, tr.version.closed a { color: var(--faint); }\ntable.issues td.block_column { color: var(--text-2); }\ntr.changeset td.revision_graph { background: none; }\nhtml table.filecontent { width: 100%; background-color: var(--sheet); border-color: var(--line); }\nhtml table.filecontent th, html table.filecontent th.line-num { background-color: var(--sunken); border-color: var(--line); color: var(--muted); }\nhtml table.filecontent th.filename { background-color: var(--sunken); color: var(--text); }\nhtml table.filecontent tr.spacing td { background: var(--sunken); }\nhtml table.filecontent tr:target th.line-num { background-color: var(--line); color: var(--text-2); }\nhtml table.filecontent tr:target td.line-code { background-color: var(--accent-soft); }\nhtml table.annotate td.line-code { background-color: var(--sheet); }\nhtml table.annotate tr.bloc-change { border-top-color: var(--line); }\nhtml li.change .copied-from { color: var(--muted); }\nhtml div.action_M { background: var(--warning-soft); }\nhtml div.action_D { background: var(--danger-soft); }\nhtml div.action_A { background: var(--success-soft); }\ntable.transitions td.enabled { background: var(--success-soft); }\ntable.fields_permissions td.readonly { background: var(--line); }\ntable.fields_permissions td.required { background: var(--danger-soft); }\ntable#time-report tbody tr.subtotal td { color: var(--text); font-style: normal; font-weight: 700; }\ntable#time-report tbody tr.total, table.issue-report tr.total, table.issue-report-detailed tr.total { background: none; border-top: 1px solid var(--line-strong); }\n.query-totals { color: var(--muted); }\n.query-totals .value { color: var(--text); }\nth[role=columnheader]:not(.no-sort):after { border-color: var(--muted) transparent; }\n#issue_tree table.issues, #relations table.issues { border-bottom: 0; }\n#issue_tree table.issues td, #relations table.issues td { border-top: 1px solid var(--line); padding: 6px 8px; }\n#issue_tree table.issues tr:first-child td, #relations table.issues tr:first-child td { border-top: 0; }\n\ninput, select, textarea, button {\n  color: var(--text);\n  background-color: var(--sheet);\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius);\n  font-family: var(--fonts-main);\n}\ninput, select, button { height: 32px; padding: 0 10px; }\ninput[type=\"checkbox\"], input[type=\"radio\"] { height: auto; accent-color: var(--accent); }\ntextarea { padding: 8px 10px; line-height: 1.5; }\nselect {\n  background-image: var(--chevron);\n  background-position: calc(100% - 8px) 50%;\n  padding-right: 28px;\n}\nselect[multiple=multiple] { background: var(--sheet); padding: 4px; }\ninput[type=\"text\"]:focus, input[type=\"password\"]:focus, input[type=\"date\"]:focus, input[type=\"number\"]:focus,\ninput[type=\"email\"]:focus, input[type=\"url\"]:focus, input[type=\"search\"]:focus, input:not([type]):focus,\nselect:focus, textarea:focus,\ninput[type=\"text\"]:active, input[type=\"password\"]:active, input[type=\"date\"]:active, input[type=\"number\"]:active,\nselect:active, textarea:active {\n  border-color: var(--accent);\n  box-shadow: var(--focus);\n  outline: none;\n}\ninput::placeholder, textarea::placeholder { color: var(--faint); }\ninput:disabled, select:disabled, textarea:disabled { background-color: var(--sunken); color: var(--faint); }\ninput.autocomplete { background-color: var(--sheet); padding-left: 24px !important; background-position: 6px 50%; }\ninput[type=\"file\"] { border: 0; height: auto; background: none; }\nselect.is-searching { border-color: var(--accent); box-shadow: var(--focus); }\n#select-search {\n  position: fixed;\n  z-index: 1000;\n  box-sizing: border-box;\n  max-width: min(480px, calc(100vw - 16px));\n  padding: 6px;\n  background: var(--overlay);\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-overlay);\n  font-size: 0.875rem;\n}\n#select-search input { width: 100%; box-sizing: border-box; }\n#select-search ul { position: relative; list-style: none; margin: 6px 0 0; padding: 0; max-height: min(360px, 60vh); overflow-y: auto; }\n#select-search li { padding: 5px 8px; border-radius: 4px; white-space: nowrap; cursor: pointer; color: var(--text); }\n#select-search li.group { padding-top: 10px; font-size: 0.75rem; font-weight: 700; color: var(--muted); cursor: default; }\n#select-search li.empty { color: var(--muted); cursor: default; }\n#select-search li[aria-selected=\"true\"] { color: var(--accent); font-weight: 700; }\n#select-search li[aria-disabled=\"true\"] { color: var(--faint); cursor: default; }\n#select-search li.active { background: var(--accent-soft); }\n#select-search mark { background: none; color: inherit; font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }\n\nhtml .select2-container--default :is(.select2-selection--single, .select2-selection--multiple) { min-height: 32px; background-color: var(--sheet); border: 1px solid var(--line-strong); border-radius: var(--radius); }\nhtml .select2-container--default.select2-container--focus .select2-selection--multiple,\nhtml .select2-container--default.select2-container--open :is(.select2-selection--single, .select2-selection--multiple) { border-color: var(--accent); box-shadow: var(--focus); }\nhtml .select2-container--default.select2-container--disabled :is(.select2-selection--single, .select2-selection--multiple) { background-color: var(--sunken); }\nhtml .select2-container--default .select2-selection--single .select2-selection__rendered { color: var(--text); line-height: 30px; padding-left: 10px; }\nhtml .select2-container--default .select2-selection--single .select2-selection__placeholder { color: var(--muted); }\nhtml .select2-container--default .select2-selection--single .select2-selection__arrow { height: 30px; }\nhtml .select2-container--default .select2-selection--single .select2-selection__arrow b { border-top-color: var(--muted); }\nhtml .select2-container--default.select2-container--open .select2-selection--single .select2-selection__arrow b { border-bottom-color: var(--muted); }\nhtml .select2-container--default .select2-selection--multiple .select2-selection__rendered { display: block; padding: 0 5px 4px; }\nhtml .select2-container--default .select2-selection--multiple .select2-selection__choice { margin-top: 4px; line-height: 20px; background-color: var(--sunken); border: 1px solid var(--line); border-radius: 4px; color: var(--text); }\nhtml .select2-container--default .select2-selection--multiple .select2-selection__choice__remove { color: var(--muted); }\nhtml .select2-container--default .select2-selection--multiple .select2-selection__choice__remove:hover { color: var(--text); }\nhtml .select2-container .select2-search--inline .select2-search__field { height: 22px; margin: 4px 0 0; color: var(--text); }\nhtml .select2-container--default .select2-search--dropdown .select2-search__field { border-color: var(--line-strong); border-radius: var(--radius); }\nhtml .select2-dropdown { background-color: var(--overlay); border-color: var(--line-strong); box-shadow: var(--shadow-overlay); color: var(--text); }\nhtml .select2-container--default .select2-results > .select2-results__options { padding: 4px; }\nhtml .select2-container--default .select2-results__option { padding: 5px 8px; border-radius: 4px; }\nhtml .select2-container--default .select2-results__option[aria-selected=true] { background: none; color: var(--accent); font-weight: 700; }\nhtml .select2-container--default .select2-results__option[aria-disabled=true] { color: var(--faint); }\nhtml .select2-container--default .select2-results__option--highlighted[aria-selected] { background-color: var(--accent-soft); color: var(--text); }\nhtml .select2-container--default .select2-results__group { color: var(--muted); }\n\nhtml .repository-urls + .repository-urls { margin-top: 12px; }\nhtml .git_url_box { display: flex; height: auto; margin: 4px 0 0; }\nhtml .git_url_box > * { float: none; height: 32px; box-sizing: border-box; border: 1px solid var(--line-strong); border-right-width: 0; border-radius: 0; }\nhtml .git_url_list { display: flex; border: 0; }\nhtml .git_url_list li { float: none; }\nhtml .git_url_list li a { height: 32px; box-sizing: border-box; line-height: 30px; border: 1px solid var(--line-strong); border-right-width: 0; background: var(--sunken); color: var(--muted); text-shadow: none; }\nhtml .git_url_list li:first-child a { border-radius: var(--radius) 0 0 var(--radius); }\nhtml .git_url_list li a:is(:hover, :focus) { background: color-mix(in srgb, var(--text) 6%, var(--sunken)); color: var(--text); border-color: var(--line-strong); text-shadow: none; }\nhtml .git_url_list li.selected a { background: var(--accent-soft); color: var(--accent); text-shadow: none; border-color: var(--line-strong); }\nhtml .git_url_text { flex: 1 1 auto; width: auto; min-width: 0; padding: 0 10px; background: var(--sheet); color: var(--text); font: 0.8125rem var(--fonts-mono); }\nhtml .git_url_permissions { width: auto; background: var(--sunken); }\nhtml .git_url_permissions span { padding: 0 10px; line-height: 30px; color: var(--muted); }\nhtml .git_url_box .clipboard-button { width: auto; margin: 0; padding: 0 14px; border-right-width: 1px; border-radius: 0 var(--radius) var(--radius) 0; }\n\ninput[type=\"submit\"], button[type=\"submit\"], input[type=\"button\"], input[type=\"reset\"], button {\n  height: 32px;\n  padding: 0 14px;\n  font-weight: 700;\n  font-size: 0.8125rem;\n  cursor: pointer;\n  background: transparent;\n  color: var(--text);\n  border: 1px solid var(--line-strong);\n  transition: background-color 120ms ease, border-color 120ms ease;\n}\ninput[type=\"button\"]:hover, input[type=\"reset\"]:hover, button:hover { background: color-mix(in srgb, var(--text) 6%, transparent); border-color: var(--faint); }\ninput[type=\"submit\"], button[type=\"submit\"] { background: var(--accent); border-color: var(--accent); color: var(--accent-text); }\ninput[type=\"submit\"]:hover, button[type=\"submit\"]:hover { background: var(--accent-hover); border-color: var(--accent-hover); }\ninput[type=\"submit\"] + input[type=\"submit\"], #sidebar input[type=\"submit\"], form:has(table.list) input[type=\"submit\"] { background: transparent; border-color: var(--line-strong); color: var(--text); }\n:is(input[type=\"submit\"] + input[type=\"submit\"], #sidebar input[type=\"submit\"], form:has(table.list) input[type=\"submit\"]):hover { background: color-mix(in srgb, var(--text) 6%, transparent); border-color: var(--faint); }\n#list-definition .buttons button { padding: 0; }\n#query_form .buttons a.icon-checked { display: inline-flex; align-items: center; height: 32px; padding: 0 14px; border-radius: var(--radius); background: var(--accent); color: var(--accent-text); font-weight: 700; text-decoration: none; }\n#query_form .buttons a.icon-checked:hover { background: var(--accent-hover); }\n#query_form .buttons a.icon-checked svg.icon-svg { stroke: var(--accent-text); }\np.buttons, .buttons { color: var(--muted); }\n\n.box {\n  background: var(--sunken);\n  color: var(--text);\n  border: 0;\n  border-radius: var(--radius);\n  box-shadow: none;\n  padding: 16px 20px;\n}\nfieldset { border: 1px solid var(--line); border-radius: var(--radius); padding: 10px 14px; }\nfieldset.collapsible { border-width: 1px 0 0; border-radius: 0; padding-left: 0; padding-right: 0; }\nlegend { color: var(--text); font-weight: 700; padding: 0 6px; }\nfieldset.collapsible > legend { padding-left: 0; }\n.box .box, #content form .box { background: none; padding: 0; }\n.box fieldset, .box fieldset.tabular {\n  background: none;\n  border: 0;\n  border-top: 1px solid var(--line);\n  border-radius: 0;\n  margin: 14px 0 0;\n  padding: 10px 0 0;\n}\n.box > fieldset:first-child, .box > :first-child > fieldset:first-child { border-top: 0; margin-top: 0; padding-top: 0; }\n.box fieldset > legend { padding: 0 8px 0 0; }\ninput[type=\"file\"]::file-selector-button {\n  height: 32px;\n  margin-right: 10px;\n  padding: 0 14px;\n  font: 700 0.8125rem var(--fonts-main);\n  color: var(--text);\n  background: var(--sheet);\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius);\n  cursor: pointer;\n}\ninput[type=\"file\"]::file-selector-button:hover { background: var(--sunken); }\n.tabular p { padding-top: 5px; padding-bottom: 5px; }\n.tabular label { color: var(--text-2); font-weight: 400; line-height: 1.35; padding-top: 7px; }\n#all_attributes :is(.splitcontentleft, .splitcontentright) select, #all_attributes #issue_parent_issue_id, #all_attributes #issue_subject, #all_attributes .jstBlock { width: calc(100% - 28px); max-width: none; }\n#all_attributes { container-type: inline-size; }\nhtml #all_attributes .select2-container { max-width: calc(100% - 28px); }\ninput#time_entry_comments { width: calc(100% - 28px); max-width: none; }\n@media screen and (min-width: 900px) {\n  #all_attributes > p > select { width: calc(50cqi - 224px); max-width: none; }\n}\n#all_attributes #issue_is_private_wrap { margin-right: 28px; }\n.tabular label.floating, .tabular label.block, .tabular label.inline, label.no-css { color: var(--text); line-height: inherit; }\n.tabular label.error, span.required { color: var(--danger-ink); }\n.tabular label.error + *:not(#issue_description_and_toolbar) { border-color: var(--danger); }\nem.info { color: var(--muted); }\n.check_box_group { background: var(--sheet); border-color: var(--line-strong); border-radius: var(--radius); }\n.check_box_group.bool_cf { background: none; }\n#query_form_content { font-size: 0.8125rem; }\n#query_form_with_buttons > p.buttons { margin: 12px 0 20px; }\n#filters-table .filter { align-items: center; }\n#query_form_content fieldset#filters, #query_form_content fieldset#options { background: var(--sunken); border: 0; border-radius: var(--radius); padding: 12px 16px; margin-bottom: 8px; }\n#query_form_content fieldset#filters > legend, #query_form_content fieldset#options > legend { float: left; width: 100%; padding: 0 0 6px; }\n#query_form_content fieldset.collapsed { background: none !important; padding: 0 !important; }\n#query_form_content fieldset > legend + * { clear: both; }\n\ndiv.issue {\n  background: none;\n  border: 0;\n  border-bottom: 1px solid var(--line);\n  border-radius: 0;\n  box-shadow: none;\n  padding: 4px 0 20px;\n  margin-bottom: 20px;\n}\ndiv.issue div.subject h3 { font-size: 1.375rem; line-height: 1.3; color: var(--text); letter-spacing: -0.01em; }\ndiv.issue div.subject p { color: var(--muted); font-size: 0.8125rem; }\ndiv.issue p.author { color: var(--muted); font-size: 0.8125rem; }\ndiv.issue .next-prev-links { color: var(--muted); font-size: 0.8125rem; }\ndiv.issue :is(img.gravatar, .avatar) { border-radius: 50%; }\ndiv#sticky-issue-header {\n  background: var(--overlay);\n  color: var(--text);\n  border: 0;\n  border-bottom: 1px solid var(--line-strong);\n  border-radius: 0;\n  box-shadow: var(--shadow-overlay);\n  margin: 0;\n  padding: 10px 24px;\n}\ndiv#sticky-issue-header .issue-heading { color: var(--text-2); }\ndiv.issue .attributes {\n  margin: 20px 0 0;\n  padding: 14px 18px;\n  background: var(--sunken);\n  border-radius: var(--radius);\n  font-size: 0.8125rem;\n}\ndiv.issue .attributes .splitcontent { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 48px; }\ndiv.issue .attributes :is(.splitcontentleft, .splitcontentright) { width: auto; }\ndiv.issue .attributes .attribute { display: grid; grid-template-columns: 9rem minmax(0, 1fr); column-gap: 12px; padding: 3px 0; min-height: 0; line-height: 1.5; }\ndiv.issue .attributes .attribute .label { width: auto; margin: 0; font-weight: 400; color: var(--muted); }\ndiv.issue .attributes .attribute .value { color: var(--text); }\ndiv.issue.overdue .due-date .value { color: var(--danger-ink); font-weight: 700; }\ndiv.issue hr { margin: 18px 0; background: var(--line); }\ndiv.issue .description > p strong, div.issue #issue_tree > p strong, div.issue #relations > p strong { color: var(--text); font-size: 0.9375rem; }\ndiv.issue .wiki { color: var(--text); }\n#issue-changesets { background: none !important; }\ndiv#issue-changesets div.changeset { border-bottom-color: var(--line); }\n\n#history h3 { font-size: 1rem; }\n#history .tab-content { border: 0; box-shadow: none; padding: 0; border-radius: 0; }\ndiv.journal, .journals div.journal.private-notes { position: relative; padding: 8px 0 8px 18px; border-left: 2px solid var(--line); margin-left: 8px; }\ndiv.journal::before {\n  content: \"\";\n  position: absolute;\n  left: -6px;\n  top: 13px;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--sheet);\n  border: 2px solid var(--line-strong);\n  box-sizing: border-box;\n}\ndiv.journal.has-notes::before { border-color: var(--accent); }\nbody.avatars-on div.journal, body.avatars-on .journals div.journal.private-notes { padding-left: 24px; }\nbody.avatars-on div.journal::before { display: none; }\ndiv.journal h4 img.gravatar { background: var(--sheet); }\ndiv.journal h4 :is(img.gravatar, .avatar) {\n  position: absolute;\n  left: -13px;\n  top: 6px;\n  margin: 0;\n  width: 24px;\n  height: 24px;\n  box-shadow: 0 0 0 3px var(--sheet);\n}\ndiv.issue div:is(.gravatar-with-child, .avatar-with-child) { margin: 2px 16px 8px 0; float: left; }\ndiv.issue div:is(.gravatar-with-child, .avatar-with-child) > :is(img.gravatar, .avatar) { float: none; margin: 0; display: flex; border-radius: 50%; }\ndiv.issue div:is(.gravatar-with-child, .avatar-with-child) > :is(img.gravatar, .avatar):nth-child(2) { top: 30px; left: 30px; border: 0; box-shadow: 0 0 0 2px var(--sheet); }\ndiv.avatar-with-child > .avatar:nth-child(2).group-avatar { background-color: var(--sheet); }\n:is(#watchers, #sidebar) :is(img.gravatar, .avatar) { margin-right: 6px; }\n:is(td.assigned_to, td.author, td.user) :is(img.gravatar, .avatar) { margin-right: 6px; }\ndiv.journal h4.note-header, div.journal h4.journal-header, .journals div.journal h4.journal-header { background: none; border: 0; padding: 0; font-size: 0.8125rem; color: var(--text); margin-bottom: 6px; }\ndiv.journal h4 a.user { font-weight: 700; }\ndiv.journal span.update-info, .journals h4.journal-header .update-info, div.journal h4 a:not(.user), .journals .journal-meta .journal-link { color: var(--muted); }\n.journals div.journal .journal-content { padding-left: 0; margin-bottom: 0; }\n.journals div.journal .journal-content .wiki { margin-left: 0; }\ndiv.journal ul.details, .journals ul.journal-details, ul.revision-info { color: var(--muted); font-size: 0.8125rem; margin: 0 0 8px; padding-left: 18px; }\ndiv.journal ul.details a, .journals .journal-details a, ul.revision-info a { color: var(--accent); }\ndiv.journal ul.details a:hover, .journals .journal-details a:hover, ul.revision-info a:hover { color: var(--accent-hover); }\ndiv.journal div.wiki { color: var(--text); }\ndiv.journal div.wiki > p:first-child { margin-top: 0; }\ndiv.journal div.wiki > :last-child { margin-bottom: 0; }\ndiv.journal.private-notes .wiki { border-left: 0; padding-left: 0; margin-left: 0; }\n#history div:target h4.note-header, .journals div:target h4.journal-header, #replies .reply:target h4.reply-header,\ndiv.wiki a:target + h1, div.wiki a:target + h2, div.wiki a:target + h3, div.wiki a:target + h4 { background: var(--accent-soft); border-radius: 4px; }\n#history .journal :is(.contextual, .journal-actions), #replies .reply .journal-meta { opacity: 0.4; }\nbody.controller-issues.action-show #content, body.controller-versions.action-index #content { background: none; box-shadow: none; padding: 0; overflow: visible; }\n:is(body.controller-issues.action-show, body.controller-versions.action-index) #content > :is(h2, .contextual) { padding-inline: 28px; }\nbody.controller-issues.action-show div.issue {\n  --sheet: var(--issue);\n  --sunken: var(--issue-sunken);\n  --line: var(--issue-line);\n  background: var(--sheet);\n  border: 0;\n  border-radius: var(--radius-sheet);\n  box-shadow: var(--shadow-sheet);\n  padding: 24px 28px;\n  margin: 8px 0 32px;\n}\nbody.controller-issues.action-show #history .tabs ul { border-bottom-color: var(--line-strong); }\nbody.controller-issues.action-show div.journal { border-left-color: var(--line-strong); }\nbody.controller-issues.action-show div.journal::before { background: var(--ground); }\nbody.controller-issues.action-show div.journal > .note {\n  background: var(--sheet);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-card);\n  padding: 12px 16px;\n}\nbody.controller-issues.action-show div.journal.private-notes > .note {\n  background: color-mix(in srgb, var(--danger) 4%, var(--sheet));\n  box-shadow: 0 0 0 1px color-mix(in srgb, var(--danger) 30%, var(--line)), var(--shadow-card);\n}\nbody.controller-issues.action-show div.journal::before { top: 25px; }\nbody.controller-issues.action-show div.journal h4 :is(img.gravatar, .avatar) { top: 18px; }\nbody.controller-issues.action-show div.journal :is(img.gravatar, .avatar) { box-shadow: 0 0 0 3px var(--ground); }\nbody.controller-issues.action-show #issue-changesets div.changeset {\n  background: var(--sheet);\n  border: 0;\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-card);\n  padding: 12px 16px;\n  margin-bottom: 12px;\n}\nbody.controller-issues.action-show #update {\n  background: var(--sheet);\n  border-radius: var(--radius-sheet);\n  box-shadow: var(--shadow-sheet);\n  padding: 20px 28px;\n  margin-bottom: 24px;\n}\n#history .journal:is(:hover, :focus-within) :is(.contextual, .journal-actions), #replies .reply:is(:hover, :focus-within) .journal-meta { opacity: 1; }\n\n#content .tabs { height: auto; margin-bottom: 20px; overflow: visible; }\n#content .tabs ul { position: static; min-width: 0; padding-left: 0; border-bottom: 1px solid var(--line); display: flex; gap: 20px; flex-wrap: wrap; }\n#content .tabs ul li { margin: 0 0 -1px; float: none; }\n#content .tabs ul li a, #content .tabs ul li a.selected {\n  font-size: 0.875rem;\n  padding: 8px 0 10px;\n  color: var(--muted);\n  font-weight: 400;\n  background: none;\n  border: 0;\n  border-bottom: 2px solid transparent;\n  border-radius: 0;\n  box-shadow: none;\n}\n#content .tabs ul li a:hover { color: var(--text); }\n#content .tabs ul li a.selected, #content .tabs ul li a.selected:hover { color: var(--text); font-weight: 700; border-bottom-color: var(--accent); background: none; }\n#content div.tabs-buttons { display: none !important; }\nhtml #content .jstBlock { box-sizing: border-box; background: var(--sheet); border: 1px solid var(--line-strong); border-radius: var(--radius); }\nhtml #content .jstBlock:focus-within { border-color: var(--accent); box-shadow: var(--focus); }\nhtml #content .jstTabs.tabs { width: auto; margin: 0; padding: 0 6px 0 12px; background: var(--sunken); border-bottom: 1px solid var(--line); border-radius: var(--radius) var(--radius) 0 0; }\nhtml #content .jstTabs.tabs ul { border-bottom: 0; gap: 16px; align-items: flex-end; flex-wrap: wrap; }\nhtml #content .jstTabs.tabs li { height: auto; margin-bottom: -1px; }\nhtml #content .jstTabs.tabs li::before { display: none; }\nhtml #content .jstTabs.tabs li a, html #content .jstTabs.tabs ul li a.selected { padding: 9px 0 7px; }\nhtml #content .jstElements { height: auto; padding: 4px 0 5px; }\nhtml #content .jstElements button {\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  margin-right: 2px;\n  background-color: transparent;\n  background-size: 16px;\n  border: 1px solid transparent;\n  border-radius: 4px;\n  opacity: 0.75;\n}\nhtml #content .jstElements button:hover { background-color: var(--sheet); border-color: var(--line-strong); opacity: 1; }\nhtml #content .jstElements .help { padding-top: 6px; }\nhtml #content .jstBlock .jstEditor textarea { vertical-align: top; width: 100%; box-sizing: border-box; padding: 10px 12px; border: 0; border-radius: 0 0 var(--radius) var(--radius); box-shadow: none; }\n#content .wiki-preview { background: var(--sheet); border: 1px dashed var(--line-strong); border-radius: var(--radius); padding: 8px 12px; }\nhtml #content .jstBlock .wiki-preview { width: auto; border: 0; border-radius: 0 0 var(--radius) var(--radius); padding: 10px 12px; }\n.wiki-preview p.empty-preview { color: var(--faint); }\n\n#errorExplanation, div.flash, .nodata, .warning, .conflict {\n  border: 0;\n  border-radius: var(--radius);\n  font-size: 0.875rem;\n  padding: 10px 14px 10px 40px;\n}\n.nodata { padding: 28px 14px; background: var(--sunken) !important; color: var(--muted); text-align: center; border: 0; }\ndiv.flash.error, #errorExplanation { background: var(--danger-soft); color: var(--danger-ink); }\ndiv.flash.error svg.icon-svg, #errorExplanation svg.icon-svg { stroke: var(--danger); }\ndiv.flash.notice { background: var(--success-soft); color: var(--success); }\ndiv.flash.notice svg.icon-svg { stroke: var(--success); }\ndiv.flash.warning, .conflict, .warning { background: var(--warning-soft); color: var(--warning-ink); }\ndiv.flash.warning svg.icon-svg, .conflict svg.icon-svg { stroke: var(--warning); }\ndiv.flash svg.icon-svg, #errorExplanation svg.icon-svg, .conflict svg.icon-svg { margin-left: -26px; margin-right: 8px; }\n\ntable.progress { border-radius: 99px; overflow: hidden; margin-top: 4px; }\ntable.progress td { height: 6px; padding: 0 !important; border: 0 !important; }\ntable.progress td.closed { background: var(--success); }\ntable.progress td.done { background: var(--accent); }\ntable.progress td.todo { background: var(--line); }\n.version-overview table.progress td { height: 8px; }\np.percent { color: var(--text-2); font-weight: 700; }\np.progress-info { color: var(--muted); margin-top: 2px; }\n\n.badge { font-size: 0.6875rem; text-transform: none; border-radius: 99px; padding: 1px 8px; bottom: 2px; letter-spacing: 0; }\n.badge.badge-private { font-size: 0.6875rem; background: none; color: var(--danger-ink); border-color: color-mix(in srgb, var(--danger) 55%, transparent); }\n.badge-count { background: var(--line); color: var(--text-2); }\n.badge-status-open { color: var(--accent); border-color: currentColor; }\n.badge-status-locked { color: var(--muted); border-color: currentColor; }\n.badge-status-closed { color: var(--success); border-color: currentColor; }\n.badge-issues-count { background: var(--sunken); color: var(--text); }\n.badge-issues-count a { color: inherit; }\n#sidebar .badge-count, .tabs .badge-count { background: var(--line); }\n\nspan.pagination { color: var(--muted); margin: 12px 0 0; }\n.pagination ul.pages li { border: 0; margin: 0 2px 0 0; line-height: 28px; border-radius: var(--radius) !important; }\n.pagination ul.pages li a, .pagination ul.pages li span { display: inline-block; min-width: 28px; box-sizing: border-box; padding: 0 8px; border-radius: var(--radius); }\n.pagination ul.pages li.page:hover { background: var(--sunken); }\n.pagination ul.pages li.current { background: var(--accent); color: var(--accent-text); }\n.pagination ul.pages li.page a:hover { color: var(--accent); }\n.pagination .per-page span.selected { color: var(--text); }\n\ndiv.wiki { color: var(--text); }\ndiv.wiki p, div.wiki li { line-height: 1.65; }\ndiv.wiki h1, div.wiki h2, div.wiki h3, div.wiki h4 { color: var(--text); letter-spacing: -0.01em; }\ndiv.wiki h1 { font-size: 1.625em; }\ndiv.wiki h2 { font-size: 1.3em; margin-top: 1.6em; padding-bottom: 6px; border-bottom: 1px solid var(--line); }\ndiv.wiki h3 { font-size: 1.1em; margin-top: 1.4em; }\ndiv.wiki pre {\n  background: var(--code);\n  border: 1px solid var(--line);\n  border-radius: var(--radius);\n  padding: 12px 14px;\n  margin: 1em 0;\n  line-height: 1.5;\n  font-size: 0.8125rem;\n}\ndiv.wiki *:not(pre) > code, div.wiki > code { background: var(--code); border: 1px solid var(--line); border-radius: 4px; padding: 0.05em 0.3em; font-size: 0.875em; }\ndiv.wiki table { border-collapse: collapse; font-size: 0.875rem; }\ndiv.wiki table { border: 0; border-collapse: separate; border-spacing: 0; }\ndiv.wiki td, div.wiki th { border: 0; border-bottom: 1px solid var(--line); }\ndiv.wiki tr:first-child > th:first-child { border-radius: var(--radius) 0 0 var(--radius); }\ndiv.wiki tr:first-child > th:last-child { border-radius: 0 var(--radius) var(--radius) 0; }\ndiv.wiki th { border-bottom: 0; }\ndiv.wiki td, div.wiki th { padding: 6px 10px; }\ndiv.wiki th { background: var(--sunken); text-align: left; }\ndiv.wiki th .table-sort { background: none; border: 0; padding: 0; margin: 0; font: inherit; color: inherit; text-align: inherit; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }\ndiv.wiki th .table-sort::after { content: \"↕\"; color: var(--faint); font-weight: 400; }\ndiv.wiki th[aria-sort=\"ascending\"] .table-sort::after { content: \"↑\"; color: var(--accent); }\ndiv.wiki th[aria-sort=\"descending\"] .table-sort::after { content: \"↓\"; color: var(--accent); }\ndiv.wiki th .table-sort:hover::after { color: var(--text); }\ndiv.wiki a.new { color: var(--danger-ink); }\ndiv.wiki ul.toc {\n  background: none;\n  border: 0;\n  border-left: 2px solid var(--line);\n  border-radius: 0;\n  padding: 2px 0 2px 14px;\n}\ndiv.wiki ul.toc > li:first-child { color: var(--muted); font-weight: 700; }\ndiv.wiki ul.toc a { color: var(--text-2); }\ndiv.wiki ul.toc a:hover { color: var(--accent); }\na.wiki-anchor:hover { color: var(--faint) !important; }\nh1:hover a.wiki-anchor, h2:hover a.wiki-anchor, h3:hover a.wiki-anchor, h4:hover a.wiki-anchor { color: var(--line-strong); }\ndiv.wiki-page .contextual a { opacity: 0.6; }\n.wiki-update-info, p.other-formats { color: var(--muted); }\n.text-diff { background: var(--code); color: var(--text); border-color: var(--line); border-radius: var(--radius); }\n.diff_out { background: var(--danger-soft); }\n.diff_out span { background: color-mix(in srgb, var(--danger) 30%, transparent); }\n.diff_in { background: var(--success-soft); }\n.diff_in span { background: color-mix(in srgb, var(--success) 30%, transparent); }\nspan.diff_in { background: color-mix(in srgb, var(--success) 25%, transparent); text-decoration: underline; text-decoration-color: var(--success); }\nspan.diff_out { background: color-mix(in srgb, var(--danger) 20%, transparent); text-decoration: line-through; text-decoration-color: var(--danger); }\n.highlight { background: var(--mark); color: inherit; }\n\n.splitcontent { gap: 32px; }\n.splitcontentleft, .splitcontentright { margin: 0; min-width: 0; }\n.splitcontent .box, #content .mypage-box, #content .projects.box {\n  background: none;\n  border: 0;\n  border-top: 1px solid var(--line);\n  border-radius: 0;\n  box-shadow: none;\n  padding: 14px 0 8px;\n  margin-bottom: 16px;\n}\n.splitcontent .box h3, .mypage-box h3 { margin-top: 0; font-size: 0.9375rem; }\n.splitcontentleft > .box:first-child, .splitcontentright > .box:first-child { border-top: 0; padding-top: 0; }\n.splitcontent .box table.list, .mypage-box table.list { border-bottom: 0; }\n.block-receiver { border-color: transparent; }\n.dragging .block-receiver { border-color: var(--line-strong); border-radius: var(--radius); }\n\n#projects-index ul.projects li.root {\n  border: 0;\n  border-top: 1px solid var(--line);\n  border-radius: 0;\n  box-shadow: none;\n  padding: 16px 4px;\n  margin-bottom: 0;\n}\n#projects-index li.root ul.projects { border-left: 2px solid var(--line); }\n#projects-index ul.projects div.root a.project { font-size: 1.0625rem; }\n#projects-index ul.projects div.description { color: var(--text-2); }\nul.projects li.root div.archived, ul.projects li.child div.archived { color: var(--faint); }\nul.properties { color: var(--muted); }\n\ndiv#activity h3 { background: none; color: var(--text); font-size: 0.9375rem; padding: 16px 0 6px; margin: 0; border-bottom: 1px solid var(--line-strong); }\ndiv#activity dl, #search-results { margin-left: 0; }\ndiv#activity dt { border-top-color: var(--line); padding-top: 12px; }\ndiv#activity dt .time { color: var(--muted); }\ndiv#activity dd span.description, #search-results dd span.description { color: var(--text-2); font-style: normal; }\ndiv#activity dt.me .time { border-bottom-color: var(--accent); }\n\ndiv#roadmap .version-article {\n  background: var(--sheet);\n  border-radius: var(--radius-sheet);\n  box-shadow: var(--shadow-sheet);\n  padding: 24px 28px;\n  margin: 8px 0 24px;\n}\ndiv#roadmap h3 { font-size: 1.125rem; }\ndiv#version-summary { background: none; }\ndiv#version-summary fieldset { border-color: var(--line); }\n@media screen and (min-width: 900px) {\n  body.controller-versions.action-show :is(div#roadmap .related-issues, .version-overview p.percent) { width: calc(72% - 16px); }\n  body.controller-versions.action-show .version-overview table.progress { width: calc(72% - 16px - 3.5rem); }\n  body.controller-versions.action-show .version-overview p.percent { text-align: right; }\n  body.controller-versions.action-show p.other-formats { margin-right: calc(28% + 16px); }\n}\n#status_by table { width: 100%; }\n#status_by td:last-child { width: 100% !important; }\n#status_by table.progress { width: calc(100% - 3rem); }\n\nhtml ul.cal { border: 1px solid var(--line); border-radius: var(--radius); box-shadow: none; overflow: hidden; }\nhtml .cal .calhead, html .cal .week-number { background: var(--sunken); color: var(--muted); font-weight: 700; }\nhtml .cal .calbody { border-color: var(--line); box-shadow: none; }\nhtml .cal .calbody.this-month { background: var(--sheet); }\nhtml .cal .calbody.other-month, html .cal .calbody.other-month.nwday { background: var(--sunken); }\nhtml .cal .calbody p.day-num { color: var(--text-2); }\nhtml .cal .calbody.other-month p.day-num { color: var(--muted); }\nhtml .cal .calbody.nwday:not(.other-month) { background: color-mix(in srgb, var(--sunken) 60%, var(--sheet)); }\nhtml .cal .calbody.today { background: var(--accent-soft); }\nhtml .cal .calbody.today p.day-num { color: var(--text); font-weight: 700; }\n\n.gantt_hdr { border-color: var(--line) !important; background-color: var(--sheet) !important; color: var(--text-2); }\n.gantt_hdr.nwday { background-color: var(--sunken) !important; color: var(--faint); }\n#gantt_area .gantt_hdr[style*=\"#eee\"], .gantt_subjects_container .gantt_hdr[style*=\"#eee\"] { background-color: var(--sunken) !important; }\n.gantt_subjects div.issue-subject:hover { background: var(--row-hover); }\n#gantt_area { background: var(--sheet); }\n.task { color: var(--muted); }\n:is(.version, .project, *).task_todo, :is(.version, .project, *).task_done, :is(.version, .project, *).task_late { background-image: none; border-radius: 2px; }\n:is(.version, .project, *).task_todo { background-color: var(--line-strong); border-color: var(--line-strong); }\n:is(.version, .project, *).task_done { background-color: var(--success); border-color: var(--success); }\n:is(.version, .project, *).task_late { background-color: var(--danger); border-color: var(--danger); }\n.task_todo.parent { background-color: var(--muted); border-color: var(--muted); }\n.task.marker { width: 8px !important; height: 8px; background-image: none; }\n.version.marker, .project.marker { clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }\n.version.marker { background-color: var(--accent); }\n.project.marker { background-color: var(--text-2); }\n.task.parent.marker, .task.parent.marker:is(.starting, .ending) { background: var(--muted); height: 8px; clip-path: polygon(0 0, 100% 0, 50% 100%); }\n.version-behind-schedule a, .issue-behind-schedule a { color: var(--warning-ink); }\n.version-overdue a, .issue-overdue a, .project-overdue a { color: var(--danger-ink); }\na#toggle-completed-versions { color: var(--muted); }\na#toggle-completed-versions svg, a#toggle-completed-versions:hover svg { stroke: var(--muted); }\n\ndiv.tooltip:hover span.tip, .ui-tooltip {\n  background: var(--overlay);\n  color: var(--text);\n  border: 0;\n  border-radius: var(--radius);\n  box-shadow: var(--shadow-overlay);\n  padding: 8px 10px;\n}\n.tooltip span.tip a { color: var(--accent) !important; }\n#ajax-indicator { background: var(--overlay); color: var(--text); border: 0; border-radius: var(--radius); box-shadow: var(--shadow-overlay); opacity: 1; }\n\nbody #context-menu { font-size: 0.8125rem; }\nbody #context-menu ul { background: var(--overlay); border: 0; border-radius: var(--radius); box-shadow: var(--shadow-overlay); padding: 4px; width: 180px; }\nbody #context-menu li { border: 0; padding: 0; border-radius: 4px; }\nbody #context-menu li:hover { border: 0; background: var(--accent-soft); border-radius: 4px; }\nbody #context-menu a, body #context-menu a:link { color: var(--text); padding: 4px 8px; line-height: 1.5; }\nbody #context-menu a:hover { color: var(--text); }\nbody #context-menu a.disabled, body #context-menu a.disabled:hover { color: var(--faint); }\nbody #context-menu li.folder > ul { left: 176px; }\nbody #context-menu.reverse-x li.folder > ul { left: auto; right: 176px; }\nbody #context-menu svg.icon-svg { stroke: var(--muted); }\nbody .context-menu-selection, body .context-menu-selection:hover, body tr.context-menu-selection td {\n  background: var(--accent-soft) !important;\n  color: var(--text) !important;\n}\nbody .context-menu-selection a, body .context-menu-selection a:hover { color: var(--accent) !important; }\nbody .context-menu-selection svg.icon-svg { stroke: var(--accent) !important; }\n\n.ui-widget, .ui-widget input, .ui-widget select, .ui-widget textarea, .ui-widget button { font-family: var(--fonts-main); font-size: 0.875rem; }\n.ui-widget-content { background: var(--overlay); color: var(--text); border-color: var(--line); }\n.ui-widget-content a { color: var(--accent); }\n.ui-widget-header { background: none; color: var(--text); border: 0; font-weight: 700; }\n.ui-dialog { border: 0 !important; border-radius: var(--radius-sheet); box-shadow: var(--shadow-overlay); padding: 8px; }\n.ui-dialog .ui-dialog-titlebar { border-bottom: 1px solid var(--line); border-radius: 0; padding: 8px 12px; }\n.ui-dialog .ui-dialog-buttonpane { background: none; border-top-color: var(--line); }\n.ui-state-default, .ui-widget-content .ui-state-default, .ui-widget-header .ui-state-default, .ui-button {\n  background: var(--sheet);\n  color: var(--text);\n  border: 1px solid var(--line-strong);\n  border-radius: var(--radius);\n}\n.ui-state-hover, .ui-widget-content .ui-state-hover, .ui-state-focus, .ui-button:hover, .ui-button:focus { background: var(--sunken); color: var(--text); border-color: var(--faint); }\n.ui-state-active, .ui-widget-content .ui-state-active, .ui-widget-header .ui-state-active { background: var(--accent); border-color: var(--accent); color: var(--accent-text); }\n.ui-state-highlight, .ui-widget-content .ui-state-highlight { background: var(--accent-soft); border-color: var(--accent); color: var(--text); }\n.ui-widget-overlay { background: rgb(8 14 22); opacity: 0.55; }\n.ui-datepicker { padding: 8px; border: 0 !important; border-radius: var(--radius); box-shadow: var(--shadow-overlay); }\n.ui-datepicker th { color: var(--muted); font-weight: 400; }\n.ui-datepicker td span, .ui-datepicker td a { text-align: center; border-radius: 4px; }\n.ui-datepicker .ui-datepicker-prev, .ui-datepicker .ui-datepicker-next { border: 0; background: none; }\n.ui-datepicker .ui-datepicker-prev-hover, .ui-datepicker .ui-datepicker-next-hover { background: var(--sunken); }\n.ui-icon { filter: var(--icon-filter, none); }\n.ui-autocomplete, .ui-menu { background: var(--overlay); border: 0 !important; border-radius: var(--radius); box-shadow: var(--shadow-overlay); padding: 4px; }\n.ui-menu .ui-menu-item-wrapper { border-radius: 4px; }\n.ui-menu .ui-state-active { background: var(--accent-soft); border-color: transparent; color: var(--text); margin: 0; }\n.ui-progressbar { border-radius: 99px; overflow: hidden; height: 8px; }\n.ui-progressbar .ui-progressbar-value { background: var(--accent); border: 0; }\n.tribute-container ul { background: var(--overlay); border: 0; border-radius: var(--radius); box-shadow: var(--shadow-overlay); }\n.tribute-container li { color: var(--text); }\n.tribute-container li.highlight { background: var(--accent-soft); color: var(--text); }\ndiv.modal { background: var(--overlay); }\n\ndiv.thumbnails div { background: var(--sheet); border: 1px solid var(--line); border-radius: var(--radius); }\ndiv.attachments span.author { color: var(--muted); }\n.attachments_fields input.filename, #existing-attachments .filename { color: var(--text); background: none; }\ndiv.fileover, p.custom-field-filedroplistner.fileover { background: var(--accent-soft); }\n.filecontent.wiki { border-color: var(--line); box-shadow: none; }\n.sample-data { background: var(--sheet); border-color: var(--line); }\n.sample-data td { border-color: var(--line); }\n\nbody.action-login #main, body.action-lost_password #main, body.action-register #main { padding-top: 64px; }\nbody.action-login #content, body.action-lost_password #content, body.action-register #content { background: none; box-shadow: none; }\n#login-form {\n  background: var(--sheet);\n  border: 0;\n  border-radius: var(--radius-sheet);\n  box-shadow: var(--shadow-sheet);\n  padding: 28px;\n  width: 360px;\n  margin-top: 0;\n}\n#login-form label { color: var(--text-2); }\n#login-form input[type=text], #login-form input[type=password] { height: 36px; }\n#login-form input[type=submit] { height: 36px; }\n\n#admin-menu a { line-height: 2; }\nimg.gravatar, .avatar { border-radius: 50%; }\n.avatar-color-0 { background-color: #c92a2a; }\n.avatar-color-1 { background-color: #c03d0b; }\n.avatar-color-3 { background-color: #237032; }\n.avatar-color-4 { background-color: #0b7285; }\n.avatar-color-5 { background-color: #1864ab; }\n.avatar-color-6 { background-color: #862e9c; }\n.avatar-color-7 { background-color: #a61e4d; }\ndiv:is(.gravatar-with-child, .avatar-with-child) > :is(img.gravatar, .avatar):nth-child(2) { border-color: var(--sheet); }\ndiv.thumbnail, div.thumbnails div { background: var(--sheet); border-color: var(--line); }\ndiv.pre-wrapper a.copy-pre-content-link { background: var(--overlay); border-color: var(--line); }\ndiv.tabs-buttons { background: var(--sheet); border-bottom-color: var(--line); }\n.markdown-alert { --alert: var(--accent); width: fit-content; border: 0; border-radius: var(--radius); background: color-mix(in srgb, var(--alert) 10%, var(--sheet)); padding: 10px 14px; }\n@property --measure { syntax: \"<length-percentage>\"; inherits: true; initial-value: 100%; }\n#content { --measure: 80ch; }\nbody.controller-issues #content { --measure: 100%; }\ndiv.wiki > :is(p, ul, ol, blockquote, dl, hr, h1, h2, h3, h4, pre, .pre-wrapper, .markdown-alert) { max-width: var(--measure); box-sizing: border-box; }\ndiv.wiki > .contextual.heading-2, div.issue .description > .contextual { margin-right: max(0px, 100% - var(--measure)); }\ndiv.wiki > blockquote { margin-right: 0; }\n.markdown-alert-tip { --alert: var(--success); }\n.markdown-alert-important { --alert: var(--status-progress); }\n.markdown-alert-warning { --alert: var(--warning); }\n.markdown-alert-caution { --alert: var(--danger); }\n.markdown-alert .markdown-alert-title { color: color-mix(in srgb, var(--alert) 60%, var(--text)); }\n.markdown-alert .markdown-alert-title svg { stroke: var(--alert); }\n\n.syntaxhl { --code-key: color-mix(in srgb, var(--accent) 70%, var(--text)); --code-string: color-mix(in srgb, var(--success) 70%, var(--text)); --code-number: color-mix(in srgb, var(--warning) 70%, var(--text)); --code-type: color-mix(in srgb, var(--status-progress) 70%, var(--text)); --code-name: color-mix(in srgb, var(--danger) 60%, var(--text)); background: none; }\n.syntaxhl :is(.c, .ch, .cm, .c1, .cs, .cp, .cpf, .go, .w) { color: var(--muted); }\n.syntaxhl :is(.k, .kc, .kd, .kn, .kr, .kp, .ow) { color: var(--code-key); }\n.syntaxhl :is(.kt, .nc, .no, .ne, .ni) { color: var(--code-type); }\n.syntaxhl :is(.s, .s1, .s2, .sa, .sb, .sc, .sd, .dl, .sh, .sx, .sr, .se, .si) { color: var(--code-string); background: none; }\n.syntaxhl :is(.m, .mb, .mf, .mh, .mi, .mo, .il) { color: var(--code-number); }\n.syntaxhl :is(.nf, .fm, .na, .nl, .nt, .nn, .gh, .gu, .gt, .gp) { color: var(--code-key); }\n.syntaxhl :is(.nb, .bp, .nv, .vc, .vg, .vi, .vm, .ss) { color: var(--code-name); }\n.syntaxhl :is(.o, .nd, .p) { color: var(--text-2); }\n.syntaxhl :is(.gd, .gr, .err) { color: var(--danger-ink); background: none; }\n.syntaxhl .gi { color: var(--success); }\n.syntaxhl .hll { background: var(--mark); }\n\n:root[data-scheme=\"dark\"] {\n  img.filecontent.image { background-color: #fff; }\n  img:is(.group-avatar, .anonymous-avatar), div.avatar-with-child > .avatar:nth-child(2).group-avatar { background-color: var(--text-2); }\n  #content .jstElements button { filter: invert(0.85); }\n  .icon:not(:has(svg)), .icon-only:not(:has(svg)) { filter: invert(0.8) hue-rotate(180deg); }\n}\n\n@media screen and (max-width: 899px) {\n  html :is(#issue_tree, #relations):not(.with-related-issues-table-headers) .issue > td:is(.start_date, .due_date, .done_ratio) { display: none; }\n  html :is(#issue_tree, #relations):not(.with-related-issues-table-headers) .issue > td:is(.status, .assigned_to) { width: auto; padding-right: 12px; }\n  html :is(#issue_tree, #relations):not(.with-related-issues-table-headers) .issue:has(.buttons a) > td.subject { padding-right: 64px; }\n  html #content > .contextual > a, html #content > .contextual .drdn, html p.buttons a { border-color: var(--line); }\n  html #content > .contextual { display: flex; flex-wrap: wrap; column-gap: 4px; }\n  html #content > .contextual > * + * { margin-left: 0 !important; }\n  html :is(#issue_tree, #relations):not(.with-related-issues-table-headers) .issue > td:not(.subject) { border-top: 0; }\n  html #header { background: var(--chrome); padding: 0; }\n  html #query_form_content fieldset#filters, html #query_form_content fieldset#options { padding: 10px; }\n  html #filters-table .filter { flex-wrap: wrap; }\n  html #filters-table .filter .field, html #filters-table .filter .operator, html #filters-table .filter .values { width: 100%; }\n  html #filters-table .filter .operator select, html #filters-table .filter .values select { width: 100%; max-width: 100%; }\n  html #main { padding: 76px 12px 12px; display: block; }\n  html div#content { padding: 16px; border-radius: var(--radius); }\n  #header a.mobile-toggle-button { color: var(--chrome-text); border-left-color: var(--chrome-line); }\n  #project-jump .drdn-trigger { background: none; color: var(--chrome-text); }\n  #project-jump .drdn-content { top: 64px; }\n  html .flyout-menu { background: var(--chrome); color: var(--chrome-text); }\n  html .flyout-menu h3 { background: var(--chrome-raised); border-color: var(--chrome-line); color: var(--chrome-muted); }\n  html .flyout-menu a, html .flyout-menu ul li a, html .flyout-menu .contextual a { color: var(--chrome-text); }\n  html .flyout-menu h4 { color: var(--chrome-text); }\n  html .flyout-menu ul li a { border-top-color: var(--chrome-line) !important; }\n  html .flyout-menu ul li a.selected, html .flyout-menu ul li a:hover { background: var(--chrome-raised); }\n  html .flyout-menu svg.icon-svg { stroke: var(--chrome-muted); }\n  div.issue .attributes .splitcontent { grid-template-columns: minmax(0, 1fr); }\n  div.issue .attributes .attribute { grid-template-columns: 7.5rem minmax(0, 1fr); }\n}\n";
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

(function () {
  var KEY = 'neomine';
  var MODES = ['system', 'light', 'dark'];
  var MODE_LABELS = { system: 'Appearance: follows your system', light: 'Appearance: light', dark: 'Appearance: dark' };
  var ICONS = {
    system: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    dark: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'
  };
  var THEMES = [
    { id: 'light', label: 'Redmine Light', scheme: 'light' },
    { id: 'solarized-light', label: 'Solarized Light', scheme: 'light' },
    { id: 'catppuccin-latte', label: 'Catppuccin Latte', scheme: 'light' },
    { id: 'dark', label: 'Redmine Dark', scheme: 'dark' },
    { id: 'solarized-dark', label: 'Solarized Dark', scheme: 'dark' },
    { id: 'nord', label: 'Nord', scheme: 'dark' },
    { id: 'dracula', label: 'Dracula', scheme: 'dark' },
    { id: 'catppuccin-mocha', label: 'Catppuccin Mocha', scheme: 'dark' }
  ];
  var GROUPS = { light: 'Light themes', dark: 'Dark themes' };
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function find(id) {
    return THEMES.filter(function (theme) { return theme.id === id; })[0];
  }

  function store(key, value, fallback) {
    if (value === fallback) localStorage.removeItem(key); else localStorage.setItem(key, value);
  }

  function mode() {
    var stored = localStorage.getItem(KEY);
    return MODES.indexOf(stored) > 0 ? stored : 'system';
  }

  function scheme() {
    var current = mode();
    return current === 'system' ? (media.matches ? 'dark' : 'light') : current;
  }

  function preferred(forScheme) {
    var theme = find(localStorage.getItem(KEY + '-' + forScheme));
    return theme && theme.scheme === forScheme ? theme : find(forScheme);
  }

  function apply() {
    var theme = preferred(scheme());
    root.dataset.theme = theme.id;
    root.dataset.scheme = theme.scheme;
    var button = document.getElementById('theme-switch');
    if (button) {
      button.setAttribute('aria-label', MODE_LABELS[mode()]);
      button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[mode()] + '</svg>';
    }
    var select = document.getElementById('theme-picker');
    if (select) select.value = theme.id;
  }

  function cycle() {
    store(KEY, MODES[(MODES.indexOf(mode()) + 1) % MODES.length], 'system');
    apply();
  }

  function choose(id) {
    var theme = find(id);
    store(KEY + '-' + theme.scheme, theme.id, theme.scheme);
    if (scheme() !== theme.scheme) store(KEY, theme.scheme, 'system');
    apply();
  }

  function controls() {
    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'theme-switch';
    button.addEventListener('click', cycle);

    var select = document.createElement('select');
    select.id = 'theme-picker';
    select.setAttribute('aria-label', 'Theme');
    Object.keys(GROUPS).forEach(function (groupScheme) {
      var group = select.appendChild(document.createElement('optgroup'));
      group.label = GROUPS[groupScheme];
      THEMES.forEach(function (theme) {
        if (theme.scheme !== groupScheme) return;
        var option = new Option(theme.label, theme.id);
        option.dataset.swatch = theme.id;
        group.appendChild(option);
      });
    });
    select.addEventListener('change', function () { choose(select.value); });

    var swatch = document.createElement('span');
    swatch.className = 'theme-swatch';
    swatch.setAttribute('aria-hidden', 'true');
    var field = document.createElement('span');
    field.className = 'theme-field';
    field.append(swatch, select);

    var wrap = document.createElement('span');
    wrap.id = 'theme-controls';
    wrap.append(button, field);
    return wrap;
  }

  apply();
  media.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    var account = document.querySelector('#top-menu #account');
    if (!account) return;
    account.parentNode.insertBefore(controls(), account);
    apply();
  });
})();

(function () {
  var touch = window.matchMedia('(pointer: coarse)');
  var popup, search, list, owner, active;

  function searchable(el) {
    return el instanceof HTMLSelectElement && !el.multiple && el.size <= 1 && !el.disabled && !touch.matches;
  }

  function fold(text) {
    return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function build() {
    popup = document.createElement('div');
    popup.id = 'select-search';
    search = document.createElement('input');
    search.type = 'search';
    search.autocomplete = 'off';
    search.spellcheck = false;
    search.setAttribute('role', 'combobox');
    search.setAttribute('aria-expanded', 'true');
    search.setAttribute('aria-autocomplete', 'list');
    search.setAttribute('aria-controls', 'select-search-list');
    list = document.createElement('ul');
    list.id = 'select-search-list';
    list.setAttribute('role', 'listbox');
    popup.append(search, list);
    search.addEventListener('input', render);
    search.addEventListener('keydown', onSearchKey);
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });
    list.addEventListener('click', function (e) {
      var item = e.target.closest('li[role="option"]');
      if (item && item.getAttribute('aria-disabled') !== 'true') commit(item);
    });
  }

  function label(item, text, query) {
    var at = query ? text.toLowerCase().indexOf(query) : -1;
    if (at < 0) { item.textContent = text || ' '; return; }
    var mark = document.createElement('mark');
    mark.textContent = text.slice(at, at + query.length);
    item.append(text.slice(0, at), mark, text.slice(at + query.length));
  }

  function render() {
    var query = fold(search.value.trim());
    var group = null;
    list.replaceChildren();
    active = null;
    Array.prototype.forEach.call(owner.options, function (option, index) {
      if (query && !fold(option.text).includes(query)) return;
      var parent = option.parentNode.tagName === 'OPTGROUP' ? option.parentNode : null;
      if (parent && parent !== group) {
        var header = document.createElement('li');
        header.className = 'group';
        header.setAttribute('role', 'presentation');
        header.textContent = parent.label;
        list.append(header);
      }
      group = parent;
      var item = document.createElement('li');
      item.id = 'select-search-' + index;
      item.dataset.index = index;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', option.selected);
      if (option.disabled) item.setAttribute('aria-disabled', 'true');
      label(item, option.text, query);
      if (option.dataset.swatch) {
        var swatch = document.createElement('span');
        swatch.className = 'theme-swatch';
        swatch.dataset.theme = option.dataset.swatch;
        item.prepend(swatch);
      }
      list.append(item);
      if (!option.disabled && (option.selected || !active)) active = item;
    });
    if (!list.children.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'No matches';
      list.append(empty);
    }
    highlight(active);
  }

  function highlight(item) {
    if (active) active.classList.remove('active');
    active = item;
    if (!item) { search.removeAttribute('aria-activedescendant'); return; }
    item.classList.add('active');
    search.setAttribute('aria-activedescendant', item.id);
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
  }

  function move(step) {
    var items = Array.prototype.slice.call(list.querySelectorAll('li[role="option"]:not([aria-disabled="true"])'));
    if (!items.length) return;
    var next = items.indexOf(active) + step;
    highlight(items[Math.max(0, Math.min(items.length - 1, next))]);
  }

  function onSearchKey(e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); move(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (active) commit(active); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === 'Tab') close(true);
  }

  function commit(item) {
    var select = owner;
    var option = select.options[item.dataset.index];
    close(true);
    if (option.selected) return;
    option.selected = true;
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function open(select, query) {
    if (!popup) build();
    owner = select;
    var name = select.labels && select.labels[0];
    search.setAttribute('aria-label', name ? name.textContent.trim() : 'Search');
    search.value = query;
    var rect = select.getBoundingClientRect();
    popup.style.left = rect.left + 'px';
    popup.style.top = rect.bottom + 4 + 'px';
    popup.style.bottom = 'auto';
    popup.style.minWidth = rect.width + 'px';
    (select.closest('.ui-dialog') || document.body).append(popup);
    render();
    popup.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - popup.offsetWidth - 8)) + 'px';
    if (rect.bottom + popup.offsetHeight + 8 > window.innerHeight && rect.top > popup.offsetHeight + 8) {
      popup.style.top = 'auto';
      popup.style.bottom = window.innerHeight - rect.top + 4 + 'px';
    }
    select.classList.add('is-searching');
    search.focus({ preventScroll: true });
    search.setSelectionRange(query.length, query.length);
  }

  function close(refocus) {
    if (!owner) return;
    var select = owner;
    owner = null;
    popup.remove();
    select.classList.remove('is-searching');
    if (refocus) select.focus({ preventScroll: true });
  }

  document.addEventListener('mousedown', function (e) {
    if (owner) {
      if (popup.contains(e.target)) return;
      var toggled = e.target === owner;
      close(toggled);
      if (toggled) { e.preventDefault(); return; }
    }
    if (e.button !== 0 || !searchable(e.target)) return;
    e.preventDefault();
    e.target.focus({ preventScroll: true });
    open(e.target, '');
  });

  document.addEventListener('keydown', function (e) {
    if (!searchable(e.target)) return;
    var typed = e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (!(typed || e.key === ' ' || e.key === 'F4' || (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp')))) return;
    e.preventDefault();
    open(e.target, typed ? e.key : '');
  });

  window.addEventListener('resize', function () { close(false); });
  document.addEventListener('scroll', function (e) {
    if (owner && !popup.contains(e.target)) close(false);
  }, true);
})();

(function () {
  var collator = new Intl.Collator(document.documentElement.lang || undefined, { numeric: true, sensitivity: 'base' });

  function number(text) {
    var value = text.replace(/[\s €$£%]/g, '');
    if (!/^[-+]?\d[\d.,]*$/.test(value)) return null;
    var comma = value.lastIndexOf(','), dot = value.lastIndexOf('.');
    if (comma >= 0 && dot >= 0) {
      value = comma > dot ? value.replace(/\./g, '').replace(',', '.') : value.replace(/,/g, '');
    } else if (comma >= 0) {
      value = /^[-+]?\d{1,3}(,\d{3})+$/.test(value) ? value.replace(/,/g, '') : value.replace(',', '.');
    } else if (/^[-+]?\d{1,3}(\.\d{3}){2,}$/.test(value)) {
      value = value.replace(/\./g, '');
    }
    return /^[-+]?\d+(\.\d+)?$/.test(value) ? parseFloat(value) : null;
  }

  function date(text) {
    var iso = text.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?$/);
    if (iso) return Date.UTC(iso[1], iso[2] - 1, iso[3], iso[4] || 0, iso[5] || 0);
    var european = text.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
    if (!european || european[2] > 12 || european[1] > 31) return null;
    return Date.UTC(european[3], european[2] - 1, european[1]);
  }

  var KINDS = [
    { parse: number, compare: function (a, b) { return a - b; } },
    { parse: date, compare: function (a, b) { return a - b; } },
    { parse: function (text) { return text; }, compare: collator.compare }
  ];

  function kindOf(texts) {
    var filled = texts.filter(Boolean);
    if (filled.length && filled.every(function (text) { return /^v?\d+(\.\d+){2,}$/.test(text); })) return KINDS[2];
    return KINDS.find(function (kind) { return filled.every(function (text) { return kind.parse(text) !== null; }); });
  }

  function sortable(table) {
    var rows = Array.prototype.slice.call(table.rows);
    var header = rows.shift();
    if (!header || rows.length < 2 || table.querySelector('[colspan], [rowspan]')) return;
    if (!Array.prototype.every.call(header.cells, function (cell) { return cell.tagName === 'TH'; })) return;
    if (!rows.every(function (row) { return row.cells.length === header.cells.length; })) return;
    var fresh = header.cloneNode(true);
    header.replaceWith(fresh);
    var heads = Array.prototype.slice.call(fresh.cells);
    heads.forEach(function (th) { th.removeAttribute('aria-sort'); });

    heads.forEach(function (th, column) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'table-sort';
      while (th.firstChild) button.append(th.firstChild);
      th.append(button);
      button.addEventListener('click', function () {
        var ascending = th.getAttribute('aria-sort') !== 'ascending';
        var texts = rows.map(function (row) { return row.cells[column].textContent.trim(); });
        var kind = kindOf(texts);
        var keyed = rows.map(function (row, index) { return { row: row, text: texts[index], key: texts[index] && kind.parse(texts[index]), index: index }; });
        keyed.sort(function (a, b) {
          if (!a.text || !b.text) return (!a.text - !b.text) || a.index - b.index;
          return (ascending ? 1 : -1) * kind.compare(a.key, b.key) || a.index - b.index;
        });
        heads.forEach(function (other) { other.removeAttribute('aria-sort'); });
        th.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
        keyed.forEach(function (item) { item.row.parentNode.append(item.row); });
      });
    });
  }

  // Run after Redmine's own ready handlers, which set up its table sorting. As a userscript, this script
  // runs before jQuery is loaded, so wait for the document and then queue behind Redmine's handlers.
  function afterRedmine(ready) {
    if (window.jQuery) return window.jQuery(ready);
    document.addEventListener('DOMContentLoaded', function () {
      if (window.jQuery) window.jQuery(ready); else ready();
    });
  }
  afterRedmine(function () {
    document.querySelectorAll('div.wiki table').forEach(sortable);
  });
})();

(function () {
  function luminance(rgb) {
    var channels = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map(function (value) {
      var c = value / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function inkTagLabels() {
    document.querySelectorAll('.tag-label-color').forEach(function (label) {
      var ink = luminance(getComputedStyle(label).backgroundColor) > 0.179 ? '#000' : '#fff';
      [label].concat(Array.prototype.slice.call(label.querySelectorAll('a'))).forEach(function (el) {
        el.style.setProperty('color', ink, 'important');
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inkTagLabels);
  else inkTagLabels();
})();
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
