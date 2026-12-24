import { statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { Rule } from 'eslint';
import { compile } from 'sass';

// A stylesheet's classes, kept until the file changes. The editor's lint
// server lives on between edits, so the file's age is part of the key.
const cache = new Map<string, { modified: number; classes: Set<string> }>();

/**
 * Renames a class the way Vite's camelCaseOnly setting does.
 * @param className The class as the stylesheet writes it, like `image-link`.
 * @returns The name code reads it by, like `imageLink`.
 */
const toCamelCase = (className: string) =>
    className
        .split(/[^a-zA-Z0-9]+|(?<=[a-z0-9])(?=[A-Z])/)
        .filter(Boolean)
        .map((word, index) => {
            const lower = word.toLowerCase();
            return index === 0
                ? lower
                : lower.charAt(0).toUpperCase() + lower.slice(1);
        })
        .join('');

/**
 * Compiles a stylesheet and collects its classes.
 * @param path The stylesheet's full path.
 * @param loadPaths Where Sass looks for `@use` paths.
 * @returns The classes, in camelCase.
 */
const readClasses = (path: string, loadPaths: string[]) => {
    const modified = statSync(path).mtimeMs;
    const cached = cache.get(path);
    if (cached?.modified === modified) {
        return cached.classes;
    }

    // Real Sass, so @use, nesting and mixins resolve as they do in the build
    const css = compile(path, { loadPaths })
        .css.replaceAll(/\/\*[\s\S]*?\*\//g, '')
        .replaceAll(/url\([^)]*\)|"[^"]*"|'[^']*'/g, '');
    const classes = new Set<string>();
    // Only selectors, the text just before each `{`
    [...css.matchAll(/([^{};]+)\{/g)].forEach(([, selector = '']) => {
        [...selector.matchAll(/\.(-?[_a-z][\w-]*)/gi)].forEach(
            ([, className = '']) => {
                classes.add(toCamelCase(className));
            },
        );
    });
    cache.set(path, { modified, classes });
    return classes;
};

/**
 * Flags `styles.someClass` when the imported CSS module has no such class,
 * which TypeScript can't catch: it types every CSS module as any string key.
 */
export const noUndefinedStyleClass: Rule.RuleModule = {
    meta: {
        type: 'problem',
        docs: {
            description:
                'Disallow reading classes a CSS module stylesheet does not have',
        },
        schema: [
            {
                type: 'object',
                properties: {
                    // Where Sass looks for `@use` paths, as in vite.config.ts
                    loadPaths: { type: 'array', items: { type: 'string' } },
                },
                additionalProperties: false,
            },
        ],
        messages: {
            unknownClass: "'{{name}}' isn't a class in {{file}}.",
            unreadableStylesheet: "Couldn't compile {{file}}: {{reason}}",
        },
    },
    create(context) {
        const [{ loadPaths = [] } = {}] = context.options as [
            { loadPaths?: string[] }?,
        ];
        // The name each stylesheet is imported as, and its classes
        const stylesheets = new Map<
            string,
            { file: string; classes: Set<string> }
        >();

        return {
            ImportDeclaration(node) {
                const file = node.source.value;
                const name = node.specifiers.find(
                    (specifier) => specifier.type === 'ImportDefaultSpecifier',
                )?.local.name;
                if (
                    typeof file !== 'string' ||
                    !file.endsWith('.module.scss') ||
                    !name
                ) {
                    return;
                }
                try {
                    const path = resolve(dirname(context.filename), file);
                    stylesheets.set(name, {
                        file,
                        classes: readClasses(path, loadPaths),
                    });
                } catch (error) {
                    context.report({
                        node: node.source,
                        messageId: 'unreadableStylesheet',
                        data: {
                            file,
                            reason: String(error).split('\n')[0] ?? '',
                        },
                    });
                }
            },
            MemberExpression(node) {
                if (
                    node.computed ||
                    node.object.type !== 'Identifier' ||
                    node.property.type !== 'Identifier'
                ) {
                    return;
                }
                const stylesheet = stylesheets.get(node.object.name);
                if (stylesheet && !stylesheet.classes.has(node.property.name)) {
                    context.report({
                        node: node.property,
                        messageId: 'unknownClass',
                        data: {
                            name: node.property.name,
                            file: stylesheet.file,
                        },
                    });
                }
            },
        };
    },
};
