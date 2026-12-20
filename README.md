# About me

Welcome! I started this project to showcase my skills from the years of experience I've culminated from school and work. Please feel free to reach out to me for any questions or feedback!

## Getting Started

The site needs Node.js 26 (the exact version is in `.nvmrc`). With [nvm-windows](https://github.com/coreybutler/nvm-windows) or [nvm](https://github.com/nvm-sh/nvm):

```sh
nvm install 26.15.0
nvm use 26.15.0
npm ci
npm start
```

## Scripts

| Command                 | What it does                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `npm ci`                | Installs exactly the versions in `package-lock.json`. Rerun it whenever the lock file changes                      |
| `npm start`             | Runs the site at <http://localhost:3000> with live reload while you edit                                           |
| `npm run preview`       | Builds the site, then serves that production build at <http://localhost:3000> for a last look before merging       |
| `npm run check`         | Runs every check below that doesn't change files: type-check, all the linters, then the Prettier formatting check  |
| `npm run typecheck`     | Type-checks with TypeScript                                                                                        |
| `npm run lint`          | Lints the code with ESLint, which also checks Prettier formatting of the `.ts`, `.tsx` and `.js` files             |
| `npm run lint:styles`   | Lints the SCSS files with Stylelint                                                                                |
| `npm run lint:markdown` | Lints the Markdown files with markdownlint                                                                         |
| `npm run lint:html`     | Validates `index.html` with html-validate                                                                          |
| `npm run lint:unused`   | Finds unused files, exports and dependencies with knip                                                             |
| `npm run format:check`  | Checks that the SCSS, Markdown, workflow and `index.html` files are formatted with Prettier, without changing them |
| `npm run format`        | Formats those files with Prettier                                                                                  |
| `npm test`              | Runs the unit tests once with a coverage report, and fails if coverage is under 90%                                |
| `npm run test:watch`    | Runs the unit tests and re-runs them as files change                                                               |
| `npm run build`         | Type-checks, then builds the production site into `build/`                                                         |
| `npm run anime:update`  | Refreshes the Anime section's saved data from AniList (see below)                                                  |

## Anime section data

The Anime section shows favorite anime by genre, my AniList statistics and my AniList avatar.

- **Which anime show:** the picks for each genre tab are in `scripts/favoriteAnime/picks.ts`. Edit that file, then run `npm run anime:update`.
- **What the update does:** it reads my list from AniList and checks the picks (10 per tab, no duplicates, no adult titles, each one scored on my list). Then it orders the covers by my score and the tabs by their average score, and writes `src/constants/data/favoriteAnime.ts`. It also downloads my avatar into `src/images/anilistAvatar.<type>` and prints anime I rated highly that aren't picked yet. If anything fails, it explains why and changes nothing. Don't edit `favoriteAnime.ts` by hand: the next update overwrites it.
- **Live on the page:** when the page opens, it asks AniList once for my current statistics and avatar, read with React 19's `use()` inside `<Suspense>`. Until AniList answers, the paragraph shows shimmering bars shaped like its text and the avatar circle shimmers. If AniList fails or takes more than 3 seconds, the page uses the statistics and avatar saved by the last update.

## Continuous Integration and deployment

Every pull request, and every push to `main`, runs the checks on GitHub Actions: `npm run check`, the tests (with the 90% coverage threshold) and the production build. A second job lints the workflow files themselves with actionlint and zizmor. The workflow is in `.github/workflows/ci.yml`.

Merging into `main` deploys the site: once both jobs pass on `main`, the workflow publishes that build to the `gh-pages` branch, which GitHub Pages serves at <https://www.markcasapao.dev>. Nothing is published if a check fails. To redeploy without a new commit, run the CI workflow on `main` from the repository's Actions tab.

Every pull request also gets a preview of its build at `https://www.markcasapao.dev/pr-preview/pr-<number>/`, linked in a comment on the PR. It updates on every push and is removed when the PR is closed or merged. The workflow is in `.github/workflows/preview.yml` and uses [pr-preview-action](https://github.com/rossjrw/pr-preview-action). The build uses relative file paths (`base: './'` in `vite.config.ts`) so the same build works in a preview's subfolder.

For both to work, GitHub Pages must stay set to **Deploy from a branch** (`gh-pages`, root) in the repository's Pages settings.

## Tech Stack

- [React 19](https://react.dev/) for the UI
- [TypeScript](https://www.typescriptlang.org/) in strict mode, so props and data are checked as you write them (also with `noUncheckedIndexedAccess`)
- [Vite](https://vite.dev/) is the dev server and build tool (the site was originally bootstrapped with Create React App)
- [Sass](https://sass-lang.com/) with [CSS modules](https://github.com/css-modules/css-modules): each component has a `*.module.scss` file in its `__styles__` folder, and its class names are scoped to that component. Shared colors, fonts and sizes live in the partials in `src/constants/scss`, and page-wide styles are in `src/styles/global.scss`
- [Vitest](https://vitest.dev/) with [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for unit tests, which focus on what the user sees and on accessibility rather than implementation details
- [Font Awesome](https://fontawesome.com/) for icons
- [GitHub Pages](https://pages.github.com/), published from GitHub Actions to the `gh-pages` branch, with a preview for each pull request

Every dependency is pinned to an exact version, and `.npmrc` keeps new installs pinned too (`save-exact`) and refuses to install on an unsupported Node version (`engine-strict`).

## Linting and formatting

Each kind of file has its own linter, and Prettier formats them all. Warnings fail every linter, the same as errors.

| Tool                                                                               | Checks                                                                                                            | Config                     |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------- |
| [ESLint 9](https://eslint.org/)                                                    | TypeScript and JavaScript, with the rule sets below                                                               | `eslint.config.js`         |
| [Stylelint](https://stylelint.io/)                                                 | SCSS: unknown or duplicate properties, invalid values, redundant shorthands                                       | `stylelint.config.js`      |
| [markdownlint](https://github.com/DavidAnson/markdownlint-cli2)                    | Markdown structure: heading levels, lists, code blocks, links                                                     | `.markdownlint.jsonc`      |
| [html-validate](https://html-validate.org/)                                        | `index.html`: valid HTML, required attributes, accessibility                                                      | `.htmlvalidate.json`       |
| [knip](https://knip.dev/)                                                          | Files, exports and dependencies that nothing uses                                                                 | `knip.config.ts`           |
| [actionlint](https://github.com/rhysd/actionlint) and [zizmor](https://zizmor.sh/) | GitHub Actions workflows: syntax and expressions, then security (injection, permissions, pinning). Run in CI only | `.github/workflows/ci.yml` |
| [Prettier](https://prettier.io/)                                                   | Formatting of every file above. For code it runs inside ESLint, so `eslint --fix` formats it                      | `.prettierrc.json`         |

### ESLint rule sets

When two rules report the same problem, the narrower one is turned off in `eslint.config.js`, with a comment naming the rule that covers it. Every `eslint-disable` comment has to name its rules and give a reason after `--`.

| Rule set                                                                                                                                                                                                                    | Checks                                                                                                                                         | Files               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| [eslint-config-airbnb-extended](https://github.com/NishargShah/eslint-config-airbnb-extended) and ESLint's own                                                                                                              | Airbnb's style and best practices, imports (order, cycles) and JSX accessibility                                                               | All                 |
| [typescript-eslint](https://typescript-eslint.io/) (strict, type-checked)                                                                                                                                                   | Type-aware TypeScript checks, exhaustive switches, one style of type import                                                                    | TypeScript          |
| [ESLint React](https://eslint-react.xyz/) (strict, type-checked) and [React Hooks](https://react.dev/reference/eslint-plugin-react-hooks)                                                                                   | React 19 best practices and the Rules of Hooks                                                                                                 | `src`               |
| [Testing Library](https://github.com/testing-library/eslint-plugin-testing-library), [jest-dom](https://github.com/testing-library/eslint-plugin-jest-dom) and [Vitest](https://github.com/vitest-dev/eslint-plugin-vitest) | Tests use queries and matchers the way they're meant to. They may not import stylesheets: they test what people and screen readers can observe | Tests               |
| [eslint-plugin-regexp](https://ota-meshi.github.io/eslint-plugin-regexp/)                                                                                                                                                   | Regexes with mistakes, parts that never match, or backtracking slow enough to freeze the page                                                  | All                 |
| [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn) (hand-picked rules)                                                                                                                          | Common mistakes, code that does nothing, and newer built-ins like `.at()` and `replaceAll()`                                                   | All                 |
| [eslint-plugin-n](https://github.com/eslint-community/eslint-plugin-n)                                                                                                                                                      | Node APIs that are deprecated or missing from the Node versions in `package.json`'s engines                                                    | Scripts and configs |
| [eslint-plugin-jsdoc](https://github.com/gajus/eslint-plugin-jsdoc)                                                                                                                                                         | Doc comments that exist are well formed. They're optional                                                                                      | TypeScript          |
| [eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments)                                                                                                                                        | Disable comments name their rules, give a reason, and still hide something                                                                     | All                 |
| Local rule in `eslint/rules/`                                                                                                                                                                                               | Every `styles.someClass` exists in its stylesheet, which TypeScript can't check                                                                | `src`               |

## Pull requests

A new pull request starts from one of two templates:

- **My own change** (the default, `.github/pull_request_template.md`): why, what changed, how I checked it.
- **Fixing an issue** (`.github/PULL_REQUEST_TEMPLATE/issue.md`): starts with a `Closes #` line, so merging closes the issue and links the two. To use it, add `?template=issue.md` to the "Open a pull request" page's address, e.g. `https://github.com/MarkeyMarke/about-me/compare/main...my-branch?template=issue.md`.
