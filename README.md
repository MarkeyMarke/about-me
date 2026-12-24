# About me

Welcome! I started this project to showcase my skills from the years of experience I've culminated from school and work. Please feel free to reach out to me for any questions or feedback!

The site is live at <https://www.markcasapao.dev>.

## Tech stack

- [React 19](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/) in strict mode
- [Vite](https://vite.dev/) as the dev server and build tool
- [Sass](https://sass-lang.com/) with [CSS modules](https://github.com/css-modules/css-modules)
- [Font Awesome](https://fontawesome.com/) for icons
- [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for unit tests
- [Playwright](https://playwright.dev/) for browser tests, with [axe](https://github.com/dequelabs/axe-core) for an accessibility scan
- [GitHub Actions](https://docs.github.com/en/actions) for checks and deploys, and [GitHub Pages](https://pages.github.com/) for hosting

## Getting started

The site needs Node.js 26 (the exact version is in `.nvmrc`). With [nvm-windows](https://github.com/coreybutler/nvm-windows) or [nvm](https://github.com/nvm-sh/nvm):

```sh
nvm install 26.15.0
nvm use 26.15.0
npm ci
npm start
```

Rerun `npm ci` whenever `package-lock.json` changes. New packages are pinned to an exact version automatically.

## Scripts

| Command                | What it does                                                              |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm start`            | Runs the site at <http://localhost:3000> with live reload                 |
| `npm run preview`      | Builds the site and serves the production build at the same address       |
| `npm run build`        | Type-checks, then builds the production site into `build/`                |
| `npm run check`        | Runs every check that doesn't change files: types, linters and formatting |
| `npm run typecheck`    | Type-checks with TypeScript                                               |
| `npm run lint`         | Runs `lint:code`, `lint:styles` and `lint:unused`                         |
| `npm run format:check` | Checks the formatting of everything ESLint doesn't cover                  |
| `npm run format:fix`   | Formats every file, code included                                         |
| `npm test`             | Runs the unit tests once, and fails if coverage is under 90%              |
| `npm run test:watch`   | Reruns the unit tests as files change                                     |
| `npm run test:browser` | Builds the site, then runs the [browser tests](#browser-tests)            |

## Linting and formatting

Warnings fail every linter, the same as errors.

| Tool                                                                               | Checks                                                  | Config                |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------- | --------------------- |
| [ESLint](https://eslint.org/)                                                      | Code, including its formatting and doc comments         | `eslint.config.ts`    |
| [Stylelint](https://stylelint.io/)                                                 | SCSS                                                    | `stylelint.config.ts` |
| [knip](https://knip.dev/)                                                          | Unused files, exports and dependencies                  | `knip.config.ts`      |
| [Prettier](https://prettier.io/)                                                   | Formatting                                              | `.prettierrc.json`    |
| [actionlint](https://github.com/rhysd/actionlint) and [zizmor](https://zizmor.sh/) | Mistakes and security problems in workflows, in CI only | `ci.yml`              |

### Comments

Every exported function, hook, component, constant and type needs a [JSDoc](https://jsdoc.app/) comment, which editors show when you hover over its name. ESLint checks this. Functions and constants that aren't exported get a comment only when they aren't simple: when someone who sees just the name and types could use them wrong, or be surprised by what's inside.

- **Functions and hooks:** what it does, each `@param`, and what it `@returns`.
- **Components:** what it's for. Its props are documented on their interface.
- **Interfaces:** the interface as a whole, and every property.

Any other comment should say why the code is the way it is, not what it does.

## Browser tests

The tests in `e2e/` cover what unit tests can't see: layout, scrolling, motion and colour contrast. Other sites are stubbed, so a test never fails because one of them is down.

Install the browsers before the first run, and after each Playwright update:

```sh
npx playwright install chromium webkit
```

- **Run one test or browser:** `npm run test:browser -- mobileMenu --project=iphone`.
- **See why a test failed:** `npx playwright show-trace <trace.zip>`. The file is in `test-results/`, or in the CI run's `playwright-traces` artifact.
- **Update Playwright:** also change the version and digest of its Docker image in `.github/workflows/ci.yml`, since the two have to match.
- **Check on a real iPhone too:** WebKit is Safari's engine, not Safari itself, so swipes and the collapsing address bar aren't covered.

## Updating the page's content

Ask Claude to update the anime, games, quotes, skills, work history, education, Steam avatar or link preview thumbnail (the picture LinkedIn shows). After every update it also checks whether the thumbnail still has your current GitHub photo. A browser test checks the rest of the thumbnail against the site. The sources, rules and steps are in [`update-page-data`](.claude/skills/update-page-data/SKILL.md).

## Pull requests

`main` only changes through pull requests. Each one has to pass every check, the unit tests, the browser tests and the build.

New pull requests start from the default template. For one that fixes an issue, add `?template=issue.md` to the address of the "Open a pull request" page, for example `https://github.com/MarkeyMarke/about-me/compare/main...my-branch?template=issue.md`. Merging it closes the issue.

### Previews

Each pull request gets a preview at `https://www.markcasapao.dev/pr-preview/pr-<number>/`, linked in a comment. It updates on every push and is removed when the pull request closes.

## Deploying

Merging into `main` deploys the site once the checks pass there. To redeploy without a new commit, run the CI workflow on `main` from the repository's Actions tab.

GitHub Pages must stay set to **Deploy from a branch** (`gh-pages`, root) in the repository's Pages settings, or deploys and previews stop working.
