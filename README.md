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

| Command                | What it does                                                                                                                                           |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm ci`               | Installs exactly the versions in `package-lock.json`. Rerun it whenever the lock file changes                                                          |
| `npm start`            | Runs the site at <http://localhost:3000> with live reload while you edit                                                                               |
| `npm run preview`      | Builds the site, then serves that production build at <http://localhost:3000> for a last look before merging                                           |
| `npm run check`        | Type-checks with TypeScript, lints with ESLint, then checks that the SCSS files are formatted with Prettier                                            |
| `npm run typecheck`    | Type-checks with TypeScript only                                                                                                                       |
| `npm run lint`         | Lints `src`, `scripts` and `eslint` with ESLint only, which also checks Prettier formatting of the `.ts`, `.tsx` and `.js` files. Warnings fail it too |
| `npm run format:check` | Checks that the SCSS files are formatted with Prettier, without changing them                                                                          |
| `npm run format`       | Formats the SCSS files with Prettier                                                                                                                   |
| `npm test`             | Runs the unit tests once with a coverage report, and fails if coverage is under 90%                                                                    |
| `npm run test:watch`   | Runs the unit tests and re-runs them as files change                                                                                                   |
| `npm run build`        | Type-checks, then builds the production site into `build/`                                                                                             |
| `npm run anime:update` | Refreshes the Anime section's saved data from AniList (see below)                                                                                      |

## Anime section data

The Anime section shows favorite anime by genre, my AniList statistics and my AniList avatar.

- **Which anime show:** the picks for each genre tab are in `scripts/favoriteAnime/picks.ts`. Edit that file, then run `npm run anime:update`.
- **What the update does:** it reads my list from AniList and checks the picks (10 per tab, no duplicates, no adult titles, each one scored on my list). Then it orders the covers by my score and the tabs by their average score, and writes `src/constants/data/favoriteAnime.ts`. It also downloads my avatar into `src/images/anilistAvatar.<type>` and prints anime I rated highly that aren't picked yet. If anything fails, it explains why and changes nothing. Don't edit `favoriteAnime.ts` by hand: the next update overwrites it.
- **Live on the page:** when the page opens, it asks AniList once for my current statistics and avatar, read with React 19's `use()` inside `<Suspense>`. Until AniList answers, the paragraph shows shimmering bars shaped like its text and the avatar circle shimmers. If AniList fails or takes more than 3 seconds, the page uses the statistics and avatar saved by the last update.

## Continuous Integration and deployment

Every pull request, and every push to `main`, runs the checks on GitHub Actions: type-check, lint, tests (with the 90% coverage threshold) and the production build. The workflow is in `.github/workflows/ci.yml`.

Merging into `main` deploys the site: once the checks pass on `main`, the workflow publishes that build to the `gh-pages` branch, which GitHub Pages serves at <https://www.markcasapao.dev>. Nothing is published if a check fails. To redeploy without a new commit, run the CI workflow on `main` from the repository's Actions tab.

Every pull request also gets a preview of its build at `https://www.markcasapao.dev/pr-preview/pr-<number>/`, linked in a comment on the PR. It updates on every push and is removed when the PR is closed or merged. The workflow is in `.github/workflows/preview.yml` and uses [pr-preview-action](https://github.com/rossjrw/pr-preview-action). The build uses relative file paths (`base: './'` in `vite.config.ts`) so the same build works in a preview's subfolder.

For both to work, GitHub Pages must stay set to **Deploy from a branch** (`gh-pages`, root) in the repository's Pages settings.

## Tech Stack

- [React 19](https://react.dev/) for the UI
- [TypeScript](https://www.typescriptlang.org/) in strict mode, so props and data are checked as you write them (also with `noUncheckedIndexedAccess`)
- [Vite](https://vite.dev/) is the dev server and build tool (the site was originally bootstrapped with Create React App)
- [Sass](https://sass-lang.com/) with [CSS modules](https://github.com/css-modules/css-modules): each component has a `*.module.scss` file in its `__styles__` folder, and its class names are scoped to that component. Shared colors, fonts and sizes live in the partials in `src/constants/scss`, and page-wide styles are in `src/styles/global.scss`
- [Vitest](https://vitest.dev/) with [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for unit tests, which focus on what the user sees and on accessibility rather than implementation details
- [ESLint 9](https://eslint.org/) with the Airbnb style rules ([eslint-config-airbnb-extended](https://github.com/NishargShah/eslint-config-airbnb-extended)), [typescript-eslint](https://typescript-eslint.io/)'s strict type-checked rules, the React Hooks rules for React 19, and [ESLint React](https://eslint-react.xyz/)'s strict rules. Tests are also checked by [eslint-plugin-testing-library](https://github.com/testing-library/eslint-plugin-testing-library), [eslint-plugin-jest-dom](https://github.com/testing-library/eslint-plugin-jest-dom) and [@vitest/eslint-plugin](https://github.com/vitest-dev/eslint-plugin-vitest), and may not import stylesheets: they test what people and screen readers can observe
- [eslint-plugin-regexp](https://ota-meshi.github.io/eslint-plugin-regexp/) checks regular expressions for mistakes, patterns that can never match, and backtracking slow enough to freeze the page
- A hand-picked set of [eslint-plugin-unicorn](https://github.com/sindresorhus/eslint-plugin-unicorn) rules catches common mistakes and code that does nothing, and points to newer built-ins (`.at()`, `replaceAll()`, `node:` imports and so on). Its full preset isn't used: it renames files, bans `null`, and asks for `for...of` loops that the Airbnb rules forbid
- Every `eslint-disable` comment names the rules it turns off and gives a reason after `--` ([eslint-comments](https://github.com/eslint-community/eslint-plugin-eslint-comments)), and one that no longer hides anything fails the lint
- A local lint rule in `eslint/rules/` checks that every `styles.someClass` exists in its stylesheet, which TypeScript can't catch
- [Prettier](https://prettier.io/) for formatting, with its settings in `.prettierrc.json`. For `.ts`, `.tsx` and `.js` files it runs as an ESLint rule, so `eslint --fix` formats them. SCSS files are checked by `npm run format:check` and formatted by `npm run format`. Both are part of `npm run check`, so badly formatted files fail it. JSON and Markdown files are not checked
- [Font Awesome](https://fontawesome.com/) for icons
- [GitHub Pages](https://pages.github.com/), published from GitHub Actions to the `gh-pages` branch, with a preview for each pull request

Every dependency is pinned to an exact version, and `.npmrc` keeps new installs pinned too (`save-exact`) and refuses to install on an unsupported Node version (`engine-strict`).

## Pull requests

A new pull request starts from one of two templates:

- **My own change** (the default, `.github/pull_request_template.md`): why, what changed, how I checked it.
- **Fixing an issue** (`.github/PULL_REQUEST_TEMPLATE/issue.md`): starts with a `Closes #` line, so merging closes the issue and links the two. To use it, add `?template=issue.md` to the "Open a pull request" page's address, e.g. `https://github.com/MarkeyMarke/about-me/compare/main...my-branch?template=issue.md`.
