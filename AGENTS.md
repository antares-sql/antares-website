# AGENTS.md

Guide for AI agents (and humans) working on **antares-sql.app**, the website of [Antares SQL](https://github.com/antares-sql/antares).
It is a static Nuxt site: the home, the downloads, a few Markdown pages and the web theme editor.

See also [DESIGN.md](DESIGN.md) for the visual language and the rules for UI changes.

## Stack

| Area | Tech |
|---|---|
| Framework | Nuxt 4 (`nuxt generate`: fully prerendered, no server at runtime), Vue 3 `<script setup lang="ts">` |
| Styling | Tailwind CSS 3 (`tailwind.config.js`, `@tailwindcss/typography` for Markdown pages) + SCSS ([assets/scss/main.scss](assets/scss/main.scss)) |
| Content | `@nuxt/content` 3 (Markdown in [content/](content/), collection in [content.config.ts](content.config.ts); needs `better-sqlite3`) |
| i18n | `@nuxtjs/i18n` 10: English at the root, `de`, `es`, `fr`, `it`, `pt` (Brazilian), `pl`, `zh` (Simplified), `ja` under `/<code>/` (see "Languages" below) |
| UI libraries | `vue-tabler-icons` (generic icons), `aos` (scroll fade-in), `vue-github-button`, `@vueuse/core` |
| Lint | ESLint 9 via `@nuxt/eslint` + `eslint-plugin-tailwindcss` (no stylistic rules) |
| Deploy | GitHub Actions [main.yml](.github/workflows/main.yml), **manual** (`workflow_dispatch`): lint, generate, publish `dist/` to `gh-pages` (`public/CNAME`) |

## Related repositories

They live next to this one (`../antares`, `../antares-nightly`) and are the source of truth for what the site shows:

- **[antares](https://github.com/antares-sql/antares)** (branch `develop`): the app. Its `README.md`, `CHANGELOG.md`, `AGENTS.md` and `DESIGN.md`
  say what the app does and how it looks. Every feature claim on the site must match them.
- **[antares-nightly](https://github.com/antares-sql/antares-nightly)**: only CI workflows that build `develop` every night.
  Releases are tagged `vX.Y.Z-nightly.N`, with `Antares-Nightly-<version>-win_x64.exe` and `Antares-Nightly-<version>-linux_x86_64.AppImage`
  (no macOS, no portable, no ARM). The latest 10 are kept.

## Layout

```text
app.vue                  Root: forces the dark theme, JSON-LD, AOS init, lang/canonical/hreflang (useLocaleHead); pages with definePageMeta({ bare: true }) skip header/footer
pages/
  index.vue              Home: hero video, About, feature cards (BaseCard), more features and value blocks (BaseGrid), supported databases (BaseStepper)
  downloads.vue          Download tables per OS: GitHub releases API, fetched client-side
  theme-editor.vue       Web theme editor (bare page, its own look: it mirrors the app)
  docs/index.vue         Docs index: one card per guide section, built from content/docs/
  [...slug].vue          Markdown pages from content/ (guides under /docs/ get DocsSidebar), plus 301 redirects of old URLs
components/
  Base*.vue              Site building blocks: BaseButton, BaseCard, BaseGrid, BaseStepper, page containers (see DESIGN.md)
  SectionHeader.vue      Eyebrow + title + lead intro shared by the sections
  AppFrame.vue           Framed app video/screenshot (poster, plays while visible)
  DownloadPlatform.vue   Download column of one OS
  DocsSidebar.vue        Menu of the guides (sticky column on desktop, collapsed on phones)
  SiteSearch.vue         Site search: button of the header and its dialog (see "Search" below)
  LanguageSwitcher.vue   Links to the current page in every language (dropdown in the header and in the footer)
  The*.vue               Header (sticky) and footer
  content/ProseImg.vue   Images of the Markdown pages: the ones in /images/docs/ open enlarged on click (lightbox)
  theme-editor/          Theme editor parts; AntaresIcon.vue draws the app icon set
content/                 Markdown pages (about.md, _privacy.md); _doc/ is excluded from the collection
  docs/                  Guides, one folder per section (see "Guides" below)
  de/ es/ fr/ it/ pt/ pl/ zh/ ja/  Translations of the pages above, same file names (content/it/about.md → /it/about/)
i18n/locales/            UI texts, one JSON per language (en.json is the reference)
composables/             useDocsNavigation: the guide sections and their pages, for the menu and the docs index
libs/
  links.ts               External links used in more than one place (donations, GitHub)
  getOS.ts               Visitor OS, to highlight the right download column
  siteSearch.ts          Matching, ranking and highlighting of the site search
  themeEditor/           Theme editor state, labels, samples; icons.json is GENERATED from the app (see below)
server/routes/search/     Search index of each language (/search/<code>.json), prerendered as static files
modules/sitemap.ts       Writes sitemap.xml after prerender (excludes the theme editor)
public/                  Static files: videos/ (home media), images/ (posters/, themes/, docs/, og.png), favicon, CNAME
scripts/videos/          Recorder of the home videos (see below)
scripts/screenshots/     Screenshots of the guides (see below)
```

## Commands

```bash
npm run dev        # dev server on http://localhost:3000 (only one per checkout: Nuxt refuses a second one)
npm run lint       # what CI runs before generating
npm run generate   # static build into .output/public (dist/ is a symlink to it)
npm run preview    # serve the generated site
```

There is no typecheck script (`nuxi typecheck` needs `vue-tsc`, not installed). Node >= 22.22.3.

## Data that comes from the app

- **Icons**: [libs/themeEditor/icons.json](libs/themeEditor/icons.json) is generated by the app, never edited by hand. After the icon set
  changes in `antares/src/renderer/libs/icons`, run in the antares repo
  `node scripts/iconKit.js ../antares-website/libs/themeEditor/icons.json` and commit the file here.
  Use it through [AntaresIcon.vue](components/theme-editor/AntaresIcon.vue): `name="table"`, `table+cog`, `table+off`, `brand:postgresql`.
  Database engine logos are always `brand:*` icons (`mysql`, `mariadb`, `postgresql`, `sqlite`, `firebird`, `sqlserver`, `duckdb`):
  a new engine logo is drawn in the app first, then exported.
- **Releases** ([pages/downloads.vue](pages/downloads.vue)): `useFetch(..., { server: false })` on the GitHub API, so nothing is prerendered
  and the tables fill in the browser. Stable is the first non-prerelease of `antares-sql/antares`, beta the first prerelease,
  nightly is `releases/latest` of `antares-sql/antares-nightly`. Assets are matched by file name regexes: when the app changes
  `artifactName`, update them. Rows without a matching asset are hidden. Unauthenticated API calls are limited to 60/hour per IP.
- **Feature texts** (home cards, About, stepper): check them against the app `CHANGELOG.md`/`README.md` before writing,
  and change them in every language.
  The supported and coming databases follow the app README ("Currently supported").

## Guides

The guides live in `content/docs/`, one folder per section (`4.ai-agents/`): the folder's `index.md` is the section overview
and gives the section its title, the other files are its pages. The header "Docs" link, the `/docs` index and the sidebar of the
guides are built from these folders: a new section or page needs no code change.

- Order the sections and the pages with a numeric prefix on the folder and file names (`1.installation/`, `1.ollama.md`): it is not part of the URL.
- Links to another guide in the same language use its URL, and anchors the slug of the heading in that language (`/it/docs/connections/#opzioni-comuni`).
- The app links some guides (`AI_GUIDE_URL` in the antares repo): don't rename or move a guide it links.
- Front matter as the existing guides: `title` (menu), `fullTitle` (h1), `description`, `head.title`.
- Every guide has a translation in `content/<locale>/docs/`, same file name; links inside it point to the same language
  (`/it/docs/ai-agents/ollama/`). A page not translated yet shows the English text at its localized URL, with `noindex`
  (and out of the sitemap): translate it before the deploy.

### Screenshots of the guides

The images in `public/images/docs/` are taken from the real app by [scripts/screenshots/capture.cjs](scripts/screenshots/capture.cjs),
one entry per image: run it again when the app changes, with the app started as in the "Flow" of the home videos on a fresh profile
(it sets the window size and **replaces the connections** of that profile by itself). `ai-chat.webp` is the exception:
it is `public/images/screenshots/11-ai-agent-chat.png` converted to WebP, as it needs a real agent.

```bash
node scripts/screenshots/capture.cjs              # all
node scripts/screenshots/capture.cjs chart plan   # only the names containing these words
```

- In a guide: `![Translated alt text](/images/docs/chart-bar.webp){width="1920" height="1200"}` on its own line, with the size of the file.
  The alt text is also the caption of the enlarged image. The screenshots show the app in English in every language.
- One or two images per page, to show what the reader will see, not one per step. No personal data on screen, as for the videos.

## Search

The header search (button, `Ctrl/⌘ K` or `/`) runs in the browser, with no external service: when it opens, it downloads the index of the
current language, `/search/<code>.json`, built from the Markdown pages with one entry per heading. New guides and pages are indexed by themselves,
the ones not translated yet with their English text. Pages that are not Markdown (downloads, docs index, theme editor) are listed in
`appPages` of [SiteSearch.vue](components/SiteSearch.vue): add new ones there. The home is left out on purpose.

## Languages

English is the source; `de`, `es`, `fr`, `it`, `pt` (Brazilian Portuguese, as the app), `pl`, `zh` (Simplified Chinese) and `ja` are full translations.

- **UI texts** live in [i18n/locales/](i18n/locales/): add a key to `en.json` and to every other file. Use `t()`/`<i18n-t>` in
  components and `useLocalePath()` for internal links. In messages, `|` (plural separator), `@`, `{` and `}` are syntax:
  page titles with `|` are composed in code. Some messages hold trusted markup (`<br>`, `<b>`) and are rendered with `v-html`.
- **Markdown pages**: one file per language, see "Layout" and "Guides".
- **Bold in Chinese and Japanese**: a closing `**` right after punctuation and right before a character (`**名前。**説明`, `**Preview (3)**を`)
  is not Markdown bold and shows the asterisks: move the punctuation out of the bold or add a space.
- **Labels of the app**: quote them as the app shows them in that language (its translations are in `antares/src/renderer/i18n/`).
  Untranslated parts of the app (the AI agents labels, for now) stay in English in the guides.
- **SEO**: `useLocaleHead()` in `app.vue` sets `<html lang>`, canonical, hreflang alternates (`x-default` is English) and `og:locale`;
  the sitemap lists every URL with its alternates. There is no automatic redirect by browser language (it would need a cookie,
  and the privacy policy promises none): the visitor picks the language with the switcher.
- The theme editor and the stats page are English only (`definePageMeta({ i18n: false })`): link them without `localePath`.

## Home cards

The first two feature cards show a video (see below), the others a still image of `public/images/home/`: crops of the guide screenshots
`chart-series` and `plan-compare`, without the explorer. When those are taken again, crop them again. The sizes of videos and images are in
`cardMedia` of [pages/index.vue](pages/index.vue).

## Home videos

The videos in `public/videos/` are recorded from the real app with [scripts/videos/](scripts/videos/), one scene file each:

| Scene | Output | Shown in |
|---|---|---|
| `main.cjs` | `main.webm` (whole window) | Hero |
| `schema-comparison.cjs` | `schema-comparison.webm` | Card "Compare two schemas, get the script" |
| `copy.cjs` | `copy.webm` | Card "From MySQL to PostgreSQL in a few clicks" |
| `schema-diagram.cjs` | `schema-diagram.webm` | Not shown now |
| `query-editor.cjs` | `query-editor.webm` | Not shown now |
| `import-export.cjs` | `import-export.webm` | Not shown now |

Flow (from the antares repo, see its `run-app` skill for `appDriver.js`):

```bash
# in ../antares
npm run test:db:up && npm run test:db:samples     # docker test DBs with the sample databases
npm run compile                                   # the driver runs dist/
node scripts/appDriver.js start --fresh
node scripts/appDriver.js press Escape            # changelog modal of a fresh profile
node scripts/appDriver.js seed                    # debug connections
node scripts/appDriver.js eval "const w=require('@electron/remote').getCurrentWindow(); w.unmaximize(); w.setContentSize(1280,800); 1"
# keep 5 connections named Sakila (MySQL), Shop (MariaDB), Analytics (PostgreSQL), Bookshop (Firebird samples), Chinook (SQLite):
# rename and remove the others through the connections store (eval), then `open` Sakila, Shop and Analytics

# in this repo
node scripts/videos/record.cjs scripts/videos/main.cjs public/videos/main.webm
node scripts/videos/sheet.cjs public/videos/main.webm 2   # contact sheet PNG to review the take
```

- **Review every take** with the contact sheet before committing it: timing, cut-off elements, unwanted popups.
- **Hero, schema comparison and copy**: run first `node scripts/screenshots/capture.cjs main-window chart-bar`, which sets the connections and opens the two of the
  scenes (then restore those two images with git). The compared schemas come from [scripts/comparisonSchemas.cjs](scripts/comparisonSchemas.cjs).
- **Update the poster** of a re-recorded video (`public/images/posters/<name>.webp`): extract a meaningful frame with the Playwright
  ffmpeg (`-ss <seconds> -frames:v 1 frame.png`) and convert it to WebP (quality ~0.8, e.g. through a canvas in Chrome).
  The hero poster also appears in `public/images/og.png`.
- **No personal data on screen**: neutral connection names, no paths with the account name (the import/export scene answers the
  file dialogs with `C:\Users\Public\antares-demo`), no real hosts.
- Default theme, window 1280×800 content size. Each video is about 12–22 s and below 2 MB.
- On Windows the PostgreSQL test port 55432 can fall in a range reserved by Hyper-V/WinNAT (`netsh int ipv4 show excludedportrange protocol=tcp`):
  start that container on another port with a compose override and edit the connection port.
- The recorder uses the `playwright-core` of the antares repo (`ANTARES_DIR`) and the ffmpeg downloaded by Playwright (VP8 only).

## Conventions

- **Commits**: Conventional Commits with a scope (`feat(downloads): ...`, `fix(home): ...`), in English. Single maintainer:
  no branch ceremony is needed, committing on the current branch is fine. Pushing and deploying are manual steps the maintainer decides.
- **Code**: 2 spaces, no semicolons, single quotes (as the existing files). Comments and UI text in English.
- **Tailwind**: utility classes in the template; custom classes only when a utility can't express it
  (`eslint-plugin-tailwindcss` flags unknown classes, the theme editor is exempt). Don't use classes of a palette that does not exist
  (e.g. `primary-*`, which the config does not define).
- Prefer the existing `Base*` components to new ad hoc markup; follow [DESIGN.md](DESIGN.md).
- Keep pages prerenderable: data that must be fresh (releases) is fetched on the client with `server: false`.

## Verifying a change

1. `npm run lint`.
2. Open the page on the dev server and look at it at desktop and phone width (the layout is mobile-first with `lg:` breakpoints).
3. For the downloads page, check the rows with the real releases (they load in the browser, not in the HTML).
4. Before a deploy, `npm run generate` must succeed (it also writes the sitemap).
