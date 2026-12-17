import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import { configs as airbnb } from 'eslint-config-airbnb-extended/legacy';

export default [
    { ignores: ['build/**', 'node_modules/**'] },

    // The same rule sets the old .eslintrc.json extended, in the same order:
    // airbnb, eslint:recommended, plugin:react/recommended and
    // plugin:prettier/recommended.
    ...airbnb.react.recommended,
    js.configs.recommended,
    react.configs.flat.recommended,
    // Rules of Hooks plus the React 19 / React Compiler checks.
    {
        plugins: { 'react-hooks': reactHooks },
        rules: reactHooks.configs['recommended-latest'].rules,
    },
    prettierRecommended,

    {
        files: ['**/*.{js,jsx}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            // The Airbnb configs set an older ecmaVersion here.
            parserOptions: { ecmaVersion: 'latest' },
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
                1,
                { extensions: ['.js', '.jsx'] },
            ],
            // React 19 ignores defaultProps on function components, so
            // optional props get their defaults as function parameters.
            'react/require-default-props': [
                'error',
                { functions: 'defaultArguments' },
            ],
            'prefer-arrow-callback': 'error',
            'prettier/prettier': [
                'error',
                {
                    tabWidth: 4,
                    trailingComma: 'all',
                    singleQuote: true,
                    bracketSpacing: true,
                    printWidth: 80,
                    endOfLine: 'auto',
                },
            ],
        },
    },

    {
        files: ['**/__test__/**', 'src/setupTests.js'],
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
        files: ['vite.config.js', 'eslint.config.js'],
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
            // These packages only expose ES module entry points, which the
            // import plugin's resolver can't follow.
            'import/no-unresolved': [
                'error',
                {
                    ignore: [
                        '^vite$',
                        '^@vitejs/plugin-react$',
                        '^eslint-plugin-prettier/recommended$',
                        '^eslint-config-airbnb-extended/legacy$',
                    ],
                },
            ],
        },
    },
];
