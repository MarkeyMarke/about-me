import { existsSync } from 'node:fs';
import { basename, dirname, relative, resolve } from 'node:path';
import type { KnipConfig } from 'knip';

// knip finds files, exports and dependencies that nothing uses:
// `npm run lint:unused`.

const projectRoot = import.meta.dirname;
const sassModuleRule = /@(?:use|forward|import)\s+'([^']+)'/g;

// Sass looks for a partial next to the stylesheet first, then in the project
// root, which vite.config.ts adds to its loadPaths.
const findPartial = (fromDir: string, spec: string) =>
    [fromDir, projectRoot]
        .map((base) => resolve(base, spec))
        .flatMap((path) => [
            `${dirname(path)}/_${basename(path)}.scss`,
            `${path}.scss`,
        ])
        .find((path) => existsSync(path));

// Turns each `@use` into an import knip can follow, so a partial counts as
// used when a stylesheet loads it.
const compileScss = (text: string, filePath: string) => {
    const fromDir = dirname(filePath);
    return [...text.matchAll(sassModuleRule)]
        .map(([, spec = '']) => findPartial(fromDir, spec))
        .filter((path) => path !== undefined)
        .map((path) => {
            const specifier = relative(fromDir, path).replaceAll('\\', '/');
            return `import './${specifier}';`;
        })
        .join('\n');
};

export default {
    compilers: { scss: compileScss },
    // The local lint rule's tests read these stylesheets by file name.
    ignore: ['eslint/rules/__test__/fixtures/**'],
    // eslint.config.js sets a jsx-a11y rule, which knip doesn't trace back
    // to this package.
    ignoreDependencies: ['eslint-plugin-jsx-a11y'],
} satisfies KnipConfig;
