/// <reference types="vitest/config" />
import { createHash } from 'node:crypto';
import { basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

/**
 * Hashes where a class comes from. Based on the path relative to the project,
 * so every machine builds the same class names.
 * @param className The class as the stylesheet writes it.
 * @param filePath The stylesheet's full path.
 * @returns A 6-character hash.
 */
const hashClassName = (className: string, filePath: string) =>
    createHash('sha256')
        .update(
            `${relative(projectRoot, filePath).replaceAll('\\', '/')}:${className}`,
        )
        .digest('base64url')
        .slice(0, 6);

export default defineConfig(({ command }) => ({
    plugins: [react()],
    resolve: {
        // `@/` is src/, as in tsconfig.app.json
        alias: [{ find: /^@\//, replacement: `${projectRoot}src/` }],
    },
    // Relative file paths in the build, so the same build works at the site's
    // root and in a PR preview's subfolder (/pr-preview/pr-N/).
    base: './',
    server: {
        port: 3000,
    },
    preview: {
        port: 3000,
    },
    build: {
        // CRA's output folder, which the deploy workflows publish.
        outDir: 'build',
    },
    css: {
        modules: {
            // `.main-page` in SCSS is `styles.mainPage` in code.
            localsConvention: 'camelCaseOnly',
            // Readable names while developing (NavBar__desktop-nav__x1Y2z3),
            // short ones in the production build (_x1Y2z3).
            generateScopedName: (className, filePath) => {
                const hash = hashClassName(className, filePath);
                if (command === 'build') {
                    return `_${hash}`;
                }
                const fileName = basename(filePath).split('.')[0] ?? '';
                return `${fileName}__${className}__${hash}`;
            },
        },
        preprocessorOptions: {
            scss: {
                // Lets SCSS files use paths like `@use 'src/constants/scss/fonts'`.
                loadPaths: [projectRoot],
            },
        },
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts',
        css: false,
        // e2e/ holds the browser tests, which Playwright runs
        include: ['{src,eslint}/**/*.test.{ts,tsx}'],
        coverage: {
            provider: 'v8',
            include: ['src/**/*.{ts,tsx}', 'eslint/**/*.ts'],
            exclude: [
                'src/**/__test__/**',
                'eslint/**/__test__/**',
                'src/setupTests.ts',
                // Only mounts the app; App itself is tested.
                'src/index.tsx',
                'src/**/*.d.ts',
            ],
            thresholds: {
                statements: 90,
                branches: 90,
                functions: 90,
                lines: 90,
            },
        },
    },
}));
