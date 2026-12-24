import js from '@eslint/js';
import type { Linter } from 'eslint';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import tseslint from 'typescript-eslint';
import { configs as airbnb } from 'eslint-config-airbnb-extended/legacy';
import eslintReact from '@eslint-react/eslint-plugin';
import testingLibrary from 'eslint-plugin-testing-library';
import jestDom from 'eslint-plugin-jest-dom';
import vitest from '@vitest/eslint-plugin';
import playwright from 'eslint-plugin-playwright';
import eslintComments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import regexp from 'eslint-plugin-regexp';
import unicorn from 'eslint-plugin-unicorn';
import node from 'eslint-plugin-n';
import jsdoc from 'eslint-plugin-jsdoc';
import { noUndefinedStyleClass } from './eslint/rules/noUndefinedStyleClass';
import { importPathStyle } from './eslint/rules/importPathStyle';

const tsFiles = ['**/*.{ts,tsx}'];
const appFiles = ['src/**/*.{ts,tsx}'];
const testFiles = ['**/__test__/**'];
const browserTestFiles = ['e2e/**/*.ts'];
const configFiles = [
    'vite.config.ts',
    'playwright.config.ts',
    'knip.config.ts',
    'eslint.config.ts',
    'stylelint.config.ts',
];
const nodeFiles = ['eslint/**/*.ts', ...configFiles];
const projectRoot = import.meta.dirname;

/**
 * Selects exported functions by name, for the jsdoc rules.
 * @param name A regex the name has to match, as an ESLint selector writes it.
 * @returns The selectors, for function declarations and arrow functions.
 */
const selectExportedFunctions = (name: string) => [
    `ExportNamedDeclaration > FunctionDeclaration[id.name=${name}]`,
    `ExportNamedDeclaration > VariableDeclaration > VariableDeclarator[id.name=${name}] > ArrowFunctionExpression`,
];
const exportedComponents = selectExportedFunctions('/^[A-Z]/');
const exportedFunctions = selectExportedFunctions('/^[a-z]/');
// Every exported value the selectors above don't cover. It selects the whole
// export, since that's what the doc comment sits on.
const exportedConstants =
    'ExportNamedDeclaration[declaration.type="VariableDeclaration"][declaration.declarations.0.init.type!="ArrowFunctionExpression"]';

export default [
    { ignores: ['build/**', 'node_modules/**'] },
    // A disable comment that no longer hides a problem fails the lint, so it
    // gets removed before it can hide the next real problem on that line.
    { linterOptions: { reportUnusedDisableDirectives: 'error' } },
    // Each disable comment names the rules it turns off and says why after
    // `--`, and a block disable is closed again, so every exception is
    // visible and explained.
    eslintComments.recommended,
    {
        rules: {
            '@eslint-community/eslint-comments/require-description': 'error',
        },
    },

    // Airbnb's TypeScript configs swap its rules for their typescript-eslint
    // versions in .ts and .tsx files.
    ...airbnb.react.recommended,
    ...airbnb.react.typescript,
    js.configs.recommended,
    // Spread, since the plugin types it as possibly missing
    { ...react.configs.flat.recommended },
    ...tseslint.configs.strictTypeChecked.map((config) => ({
        ...config,
        files: tsFiles,
    })),
    // Regexes that are wrong, can never match, or backtrack so much they can
    // freeze the page, plus simpler ways to write the same regex.
    regexp.configs['flat/recommended'],
    {
        // Picked from unicorn instead of its whole preset, which also renames
        // files, bans null and abbreviations, and asks for for...of loops
        // that the Airbnb rules forbid. These catch bugs or point to the
        // newer built-in way of doing the same thing.
        plugins: { unicorn },
        rules: {
            // Mistakes the code doesn't flag on its own
            'unicorn/error-message': 'error',
            'unicorn/throw-new-error': 'error',
            'unicorn/prefer-type-error': 'error',
            'unicorn/no-thenable': 'error',
            'unicorn/no-invalid-fetch-options': 'error',
            'unicorn/no-invalid-remove-event-listener': 'error',
            'unicorn/no-await-in-promise-methods': 'error',
            'unicorn/no-single-promise-in-promise-methods': 'error',
            'unicorn/no-negation-in-equality-check': 'error',
            'unicorn/no-length-as-slice-end': 'error',
            'unicorn/no-instanceof-builtins': 'error',
            'unicorn/no-new-array': 'error',
            // Code that does nothing
            'unicorn/no-useless-spread': 'error',
            'unicorn/no-useless-length-check': 'error',
            'unicorn/no-useless-fallback-in-spread': 'error',
            'unicorn/no-useless-promise-resolve-reject': 'error',
            // The newer built-in way to do the same thing
            'unicorn/prefer-node-protocol': 'error',
            'unicorn/prefer-at': 'error',
            'unicorn/prefer-string-replace-all': 'error',
            'unicorn/prefer-string-slice': 'error',
            'unicorn/prefer-array-find': 'error',
            'unicorn/prefer-array-some': 'error',
            'unicorn/prefer-array-flat-map': 'error',
            'unicorn/prefer-array-index-of': 'error',
            'unicorn/prefer-set-has': 'error',
            'unicorn/prefer-math-min-max': 'error',
            'unicorn/prefer-structured-clone': 'error',
            'unicorn/prefer-add-event-listener': 'error',
            'unicorn/prefer-modern-dom-apis': 'error',
            'unicorn/prefer-dom-node-text-content': 'error',
        },
    },
    // Rules of Hooks plus the React 19 / React Compiler checks.
    reactHooks.configs.flat['recommended-latest'],
    // React best practices that know React 19, with type information. It
    // replaces eslint-plugin-react's rules that check the same things; the
    // official react-hooks rules above stay on.
    ...[
        eslintReact.configs['strict-type-checked'],
        eslintReact.configs['disable-conflict-eslint-plugin-react'],
    ].map((config) => ({ ...config, files: appFiles })),
    // Exported functions, components, constants and types have a doc comment,
    // and so does every prop and interface property: that's what a caller sees
    // in the editor.
    { ...jsdoc.configs['flat/recommended-typescript-error'], files: tsFiles },
    {
        files: tsFiles,
        rules: {
            'jsdoc/require-jsdoc': [
                'error',
                {
                    // An empty comment added by --fix would hide the gap
                    enableFixer: false,
                    require: { FunctionDeclaration: false },
                    contexts: [
                        ...exportedComponents,
                        ...exportedFunctions,
                        exportedConstants,
                        'ExportNamedDeclaration > TSInterfaceDeclaration',
                        'ExportNamedDeclaration > TSTypeAliasDeclaration',
                        'TSInterfaceDeclaration[id.name=/Props$/]',
                        ':matches(ExportNamedDeclaration > TSInterfaceDeclaration, TSInterfaceDeclaration[id.name=/Props$/]) > TSInterfaceBody > :matches(TSPropertySignature, TSMethodSignature)',
                    ],
                },
            ],
            // Not on components: their props are documented on the interface,
            // and they all return an element.
            'jsdoc/require-param': [
                'error',
                {
                    contexts: exportedFunctions,
                    checkDestructured: false,
                    enableFixer: false,
                },
            ],
            'jsdoc/require-returns': [
                'error',
                { contexts: exportedFunctions, enableFixer: false },
            ],
            // A destructured parameter's properties are documented on its
            // interface.
            'jsdoc/check-param-names': ['error', { checkDestructured: false }],
        },
    },
    {
        // Test helpers aren't an API, so their doc comments are optional
        files: testFiles,
        rules: {
            'jsdoc/require-jsdoc': 'off',
            'jsdoc/require-param': 'off',
            'jsdoc/require-returns': 'off',
        },
    },
    // Code that runs in Node (scripts, local lint rules, config files) only
    // uses Node APIs that exist in the version package.json's engines allows,
    // and none that are deprecated.
    { ...node.configs['flat/recommended-module'], files: nodeFiles },
    {
        files: nodeFiles,
        rules: {
            // TypeScript already reports imports that don't resolve, and this
            // rule can't follow the extensionless imports in eslint/.
            'n/no-missing-import': 'off',
        },
    },
    {
        // One rule per check: each rule here is off because another rule that
        // is on already catches everything it does.
        rules: {
            // @eslint-react has the same checks as these React Hooks rules,
            // and also follows setState through helper functions. React Hooks
            // keeps the checks only it has (refs, immutability, globals...).
            'react-hooks/rules-of-hooks': 'off',
            'react-hooks/exhaustive-deps': 'off',
            'react-hooks/static-components': 'off',
            'react-hooks/use-memo': 'off',
            'react-hooks/void-use-memo': 'off',
            'react-hooks/purity': 'off',
            'react-hooks/set-state-in-effect': 'off',
            'react-hooks/set-state-in-render': 'off',
            'react-hooks/error-boundaries': 'off',
            'react-hooks/unsupported-syntax': 'off',
            // Covered by @eslint-react/static-components
            '@eslint-react/no-nested-component-definitions': 'off',
            // Covered by @eslint-react/no-unused-props
            'react/no-unused-prop-types': 'off',
            // Covered by @eslint-react/no-class-component
            'react/prefer-stateless-function': 'off',
            // Covered by core no-script-url, which checks every string
            '@eslint-react/dom-no-script-url': 'off',
            // Covered by @eslint-react/dom-no-dangerously-set-innerhtml
            '@eslint-react/dom-no-dangerously-set-innerhtml-with-children':
                'off',
            // Covered by core no-useless-escape, which also checks strings
            'regexp/no-useless-escape': 'off',
            // Covered by import/no-extraneous-dependencies, which also checks
            // that dev dependencies stay out of the site's code
            'n/no-extraneous-import': 'off',
            // Covered by linterOptions.reportUnusedDisableDirectives
            '@eslint-community/eslint-comments/no-unused-enable': 'off',
            // Deprecated in favour of core no-loss-of-precision
            '@typescript-eslint/no-loss-of-precision': 'off',
        },
    },
    {
        files: appFiles,
        rules: {
            // An effect missing a dependency reads stale values: a bug, not style
            '@eslint-react/exhaustive-deps': 'error',
        },
    },
    // Tests use Testing Library and jest-dom the way they're meant to: by what
    // people and screen readers can observe, not the page's HTML structure.
    { ...testingLibrary.configs['flat/react'], files: ['src/**/__test__/**'] },
    {
        files: ['src/**/__test__/**'],
        rules: {
            // React 19 needs an awaited act around a render that suspends, so
            // only act calls that wrap nothing but Testing Library are flagged.
            'testing-library/no-unnecessary-act': [
                'error',
                { isStrict: false },
            ],
            // user-event acts like a person would. fireEvent is only for what
            // it can't produce: the end of an animation, and touches that move.
            'testing-library/prefer-user-event': [
                'error',
                {
                    allowedMethods: [
                        'animationEnd',
                        'touchStart',
                        'touchEnd',
                        'touchCancel',
                    ],
                },
            ],
            'testing-library/prefer-user-event-setup': 'error',
        },
    },
    { ...jestDom.configs['flat/recommended'], files: ['src/**/__test__/**'] },
    { ...vitest.configs.recommended, files: testFiles },
    // Browser tests wait for conditions, never a fixed time, and await every
    // check.
    { ...playwright.configs['flat/recommended'], files: browserTestFiles },
    {
        files: browserTestFiles,
        rules: {
            // Helpers named expectSomething() hold checks too
            'playwright/expect-expect': [
                'error',
                { assertFunctionPatterns: ['^expect[A-Z]'] },
            ],
        },
    },
    prettierRecommended,

    {
        // TypeScript types a CSS module as any string key, so this rule checks
        // that each `styles.someClass` exists in its stylesheet.
        files: appFiles,
        plugins: {
            local: {
                rules: {
                    'no-undefined-style-class': noUndefinedStyleClass,
                    'import-path-style': importPathStyle,
                },
            },
        },
        rules: {
            'local/no-undefined-style-class': [
                'error',
                { loadPaths: [projectRoot] },
            ],
            // Imports that leave a barrel use the @/ alias; imports inside it
            // stay relative, so a barrel moves as a unit.
            'local/import-path-style': [
                'error',
                { srcRoot: `${projectRoot}/src` },
            ],
        },
    },

    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.browser,
            },
        },
        settings: {
            react: { version: 'detect' },
        },
        rules: {
            'react/react-in-jsx-scope': 'off',
            'react/jsx-filename-extension': [
                'error',
                { extensions: ['.jsx', '.tsx'] },
            ],
            // React 19 ignores defaultProps on function components, so
            // optional props get their defaults as function parameters.
            'react/require-default-props': [
                'error',
                { functions: 'defaultArguments' },
            ],
            'prefer-arrow-callback': 'error',
            // A label may either wrap its control or point to it with htmlFor.
            // Airbnb asks for both, but wrapping a select adds the chosen
            // option to the select's name. 'either' is the plugin's default.
            'jsx-a11y/label-has-associated-control': [
                'error',
                { assert: 'either' },
            ],
            'import/no-default-export': 'error',
            'import/prefer-default-export': 'off',
        },
    },

    {
        files: tsFiles,
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            // TypeScript checks props, so PropTypes aren't needed.
            'react/prop-types': 'off',
            // Optional props are typed as possibly undefined, so they don't
            // need a default. typescript-eslint flags `= undefined` defaults.
            'react/require-default-props': 'off',
            // A switch on a union type lists every member, so adding one shows
            // each switch that needs a new case. Only a switch on a wider type,
            // like string, needs a default. This replaces Airbnb's
            // default-case, whose default on a union would hide a missing case.
            '@typescript-eslint/switch-exhaustiveness-check': [
                'error',
                { requireDefaultForNonUnion: true },
            ],
            'default-case': 'off',
            // includes(), startsWith() and endsWith() over indexOf() checks,
            // regex tests and slice comparisons. These use type information,
            // so unlike unicorn's versions they skip objects whose indexOf
            // isn't a string's or an array's.
            '@typescript-eslint/prefer-includes': 'error',
            '@typescript-eslint/prefer-string-starts-ends-with': 'error',
            // verbatimModuleSyntax already makes type imports say `type`.
            // These pick one way to write it: `import type { A }` when
            // everything imported is a type, and `import { b, type A }` when
            // values and types come from the same file.
            '@typescript-eslint/no-import-type-side-effects': 'error',
            'import/no-duplicates': ['error', { 'prefer-inline': true }],
            // Numbers read fine in template strings, like `${radius}vh`.
            '@typescript-eslint/restrict-template-expressions': [
                'error',
                { allowNumber: true },
            ],
            // Imports leave out .ts and .tsx, like they left out .js and .jsx.
            'import/extensions': [
                'error',
                'ignorePackages',
                { js: 'never', jsx: 'never', ts: 'never', tsx: 'never' },
            ],
        },
    },

    {
        files: ['**/*.{js,jsx}'],
        languageOptions: {
            // The Airbnb configs set an older ecmaVersion here.
            parserOptions: { ecmaVersion: 'latest' },
        },
    },

    {
        files: ['**/__test__/**', 'src/setupTests.ts'],
        languageOptions: {
            globals: {
                ...globals.vitest,
            },
        },
        rules: {
            'import/no-extraneous-dependencies': [
                'error',
                { devDependencies: true },
            ],
        },
    },

    {
        files: testFiles,
        rules: {
            // A class is how something is drawn, not what it does, and a test
            // can't see styles anyway: it has no real browser. Tests check what
            // people and screen readers can observe; looks get checked in a
            // browser.
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['**/*.module.scss'],
                            message:
                                'Test what people and screen readers can observe, not stylesheet classes.',
                        },
                    ],
                },
            ],
        },
    },

    {
        // Lint rules made for this project, run by ESLint in Node.
        files: ['eslint/**/*.ts'],
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
        rules: {
            'import/no-extraneous-dependencies': [
                'error',
                { devDependencies: true },
            ],
        },
    },

    {
        files: browserTestFiles,
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
        rules: {
            'import/no-extraneous-dependencies': [
                'error',
                { devDependencies: true },
            ],
        },
    },

    {
        files: configFiles,
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
        rules: {
            'import/no-extraneous-dependencies': [
                'error',
                { devDependencies: true },
            ],
            // The tools read their config from a default export.
            'import/no-default-export': 'off',
        },
    },

    {
        files: ['eslint.config.ts'],
        rules: {
            // These packages only expose ES module entry points, which the
            // import plugin's resolver can't follow.
            'import/no-unresolved': [
                'error',
                {
                    ignore: [
                        '^eslint-plugin-prettier/recommended$',
                        '^eslint-config-airbnb-extended/legacy$',
                        '^typescript-eslint$',
                    ],
                },
            ],
        },
    },
] satisfies Linter.Config[];
