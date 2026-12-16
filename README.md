# Neomine

A modern theme for Redmine 6.1 and 6.0 that still feels like Redmine. It follows the system light or dark mode. In the top bar, an icon switches between system, light and dark, and a picker sets the theme for each mode: Redmine, Solarized, Catppuccin Latte or Mocha, Nord or Dracula. Each person's choice is stored in their browser.

- One raised content sheet on a calm grey background. Inside it there are no nested boxes, only spacing and hairlines.
- On an issue, the issue itself is the sheet and the history sits below it as separate cards.
- Redmine's steel blue is kept for the header and project tabs, and Redmine Light keeps the classic yellow issue card.
- Every theme reaches into the details: code highlighting, the Gantt chart, the calendar and the roadmap use its colours, and coloured text keeps readable contrast.
- On a phone, toolbars wrap cleanly and subtasks and related issues show as compact rows.
- Every dropdown can be searched: type to filter on any part of an option. The real `<select>` keeps the value, so Redmine's forms work unchanged. Touch devices keep their native picker.
- Tables in wiki pages and issues sort when you click a header. Each column is sorted as numbers, dates (`dd/mm/yyyy` or ISO) or text, whichever fits all its cells. This replaces Redmine's own table sorting, which only recognises numbers.
- Plugins that use Select2, such as RedmineUP Tags, get the same fields and dropdowns as the rest of Redmine.
- Redmine Git Hosting's clone URLs line up as one field per repository, in the theme's colours.
- RedmineUP Agile's board shows its columns as lanes of cards, and its card colours follow the theme.
- CSS and one small script. It needs no plugin, build step or library, and it uses Noto Sans, the font Redmine already ships.

![An issue in Redmine Light](.github/screenshots/issue-light.png)

![The same issue in Redmine Dark](.github/screenshots/issue-dark.png)

![The issue history as cards](.github/screenshots/history-dark.png)

![The issue list](.github/screenshots/issues-light.png)

![Picking a theme, here Dracula](.github/screenshots/themes-dracula.png)

![The roadmap in Nord](.github/screenshots/roadmap-nord.png)

![Searching the assignee dropdown, in Solarized Light](.github/screenshots/search-select.png)

## Install

Clone this repository into Redmine's `themes` directory as `neomine`:

```shell
git clone https://github.com/roerbakei/neomine.git /path/to/redmine/themes/neomine
```

Restart Redmine, then choose **Neomine** under *Administration → Settings → Display → Theme*.

## Use it as a userscript

If your Redmine runs another theme, you can still use Neomine for yourself, as a userscript in your own browser:

1. Install a userscript manager, such as [Violentmonkey](https://violentmonkey.github.io/) or Tampermonkey.
2. Open [neomine.user.js](https://github.com/roerbakei/neomine/raw/main/dist/neomine.user.js) and confirm the install.
3. In the script's settings, add your Redmine's address as a match pattern, such as `https://redmine.example.com/*`.
   The script itself only matches a placeholder, so it does nothing until you add one. Your own patterns stay when the script updates.

The userscript manager checks for updates by itself.
It works best on a Redmine that uses the default theme, and you don't need it once your Redmine runs Neomine itself: switch it off then.

`dist/neomine.user.js` is built from `stylesheets/application.css` and `javascripts/theme.js`.
After you change either, rebuild it and commit it with the change:

```shell
docker compose -f compose.userscript.yaml run --rm build
```

The version only changes when the output does, so the userscript manager only updates when there is something new.
To test the userscript, run the preview on Redmine's default theme with `REDMINE_THEME= docker compose up`, then run the tests with `NEOMINE_USERSCRIPT=1 npm test`.

## Preview

```shell
docker compose up
```

Open http://127.0.0.1:3077. The preview runs Redmine 6.1; to check 6.0, start it with `REDMINE_VERSION=6.0 docker compose up` after `docker compose down -v`. The preview seeds demo projects, issues, a wiki and time entries. Sign in as `admin` / `preview-admin`.
Restart the container after you edit the CSS or JavaScript, because Redmine compiles theme assets when it boots.

To preview a plugin, unpack it into `vendor/plugins/` (ignored by git) and mount it from a `compose.override.yaml`. For RedmineUP Tags, the seed then tags a few issues:

```yaml
services:
  redmine:
    environment:
      REDMINE_PLUGINS_MIGRATE: "1"
    volumes:
      - ./vendor/plugins/redmineup_tags:/usr/src/redmine/plugins/redmineup_tags:ro
```

Redmine Git Hosting needs gitolite, so `src/plugins/git_hosting` stands in for it: it shows the plugin's clone URLs, with the plugin's own CSS, on a project's overview. Mount it as `./src/plugins/git_hosting:/usr/src/redmine/plugins/git_hosting:ro`; the seed then gives Atlas API five repositories.

With the preview running, `src/` holds the tests and the script that takes the screenshots above. `npm test` runs a smoke test of the theme controls and the searchable dropdowns, then checks text contrast (WCAG AA, with axe-core) on the main pages in every theme. GitHub Actions runs it on Redmine 6.0 and 6.1 for every push.

```shell
cd src
npm install
npx playwright install chromium
npm test
npm run screenshots
```

## Themes and rebranding

Every colour is a custom property at the top of `stylesheets/application.css`.
A theme is one block of 20 colours, such as `[data-theme="nord"]`. Soft tints, hover and focus colours are mixed from those.
Shadows and other rules that differ between light and dark sit under `:root[data-scheme="dark"]`.

A theme may set `--issue-tint` to give the issue card its own tint. Code highlighting is mixed from the theme's accent, success, warning, danger and progress colours, so a new theme needs no syntax palette.

To add a theme, copy a block, give it a new id, and add that id with its label and scheme to `THEMES` in `javascripts/theme.js`.
To rebrand, change `--chrome` and `--accent` in the default `:root` block.

## License

MIT © roerbakei
