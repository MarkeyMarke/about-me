import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000,
    },
    preview: {
        port: 3000,
    },
    build: {
        // Keep CRA's output folder so the gh-pages deploy script still works.
        outDir: 'build',
    },
    css: {
        preprocessorOptions: {
            scss: {
                // Lets SCSS files use paths like `@use 'src/constants/fonts'`.
                loadPaths: [projectRoot],
            },
        },
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.js',
        css: false,
    },
});
