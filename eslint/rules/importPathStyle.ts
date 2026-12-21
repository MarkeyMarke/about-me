import { existsSync } from 'node:fs';
import {
    basename,
    dirname,
    isAbsolute,
    join,
    relative,
    resolve,
} from 'node:path';
import type { Rule } from 'eslint';

const ALIAS = '@/';

// Folders that belong to the files beside them rather than being places of
// their own: a test or a stylesheet sits next to what it covers.
const COMPANION_FOLDERS = new Set(['__test__', '__styles__']);

// Calls that take a module path like an import does
const MODULE_PATH_CALLS = new Set([
    'mock',
    'doMock',
    'unmock',
    'doUnmock',
    'importActual',
    'importMock',
]);

const toPosix = (path: string) => path.replaceAll('\\', '/');

// A relative import path, which must start with a dot
const toRelativePath = (fromDir: string, target: string) => {
    const path = toPosix(relative(fromDir, target));
    return path.startsWith('.') ? path : `./${path}`;
};

const isInside = (folder: string, path: string) => {
    const fromFolder = relative(folder, path);
    return (
        fromFolder === '' ||
        (!fromFolder.startsWith('..') && !isAbsolute(fromFolder))
    );
};

// The outermost folder above the path, short of src, with an index.ts
// barrel. A nested barrel moves with its parent, so the parent is the unit.
const findBarrel = (fromPath: string, srcRoot: string) => {
    let barrel: string | undefined;
    for (
        let dir = fromPath;
        isInside(srcRoot, dir) && dir !== srcRoot;
        dir = dirname(dir)
    ) {
        if (existsSync(join(dir, 'index.ts'))) {
            barrel = dir;
        }
    }
    return barrel;
};

const withoutCompanionFolder = (dir: string) =>
    COMPANION_FOLDERS.has(basename(dir)) ? dirname(dir) : dir;

/**
 * Whether a file may reach a path with a relative import: anywhere in its own
 * barrel (its outermost one, nested barrels included), or, for a file in no
 * barrel, only its own folder.
 */
const mayImportRelatively = (
    fileDir: string,
    target: string,
    srcRoot: string,
) => {
    const barrel = findBarrel(fileDir, srcRoot);
    if (barrel !== undefined) {
        return isInside(barrel, target);
    }
    // A barrel beside the file is a place of its own, not part of the folder
    return (
        findBarrel(target, srcRoot) === undefined &&
        withoutCompanionFolder(dirname(target)) ===
            withoutCompanionFolder(fileDir)
    );
};

/** A string literal node, whatever parser made it */
interface StringNode {
    type: string;
    value?: unknown;
    range?: [number, number];
}

/** The module path in a TypeScript `import('...')` type, if any */
const importTypeSource = (node: unknown): StringNode | undefined => {
    const { argument, source } = node as {
        argument?: { type: string; literal?: StringNode };
        source?: StringNode;
    };
    return argument?.type === 'TSLiteralType' ? argument.literal : source;
};

/**
 * Imports that leave the file's barrel use the `@/` alias for src; imports
 * inside a barrel stay relative, so a barrel can move as a unit. A file in no
 * barrel (a project-wide helper, the root component) imports only its own
 * folder relatively.
 */
export const importPathStyle: Rule.RuleModule = {
    meta: {
        type: 'suggestion',
        fixable: 'code',
        docs: {
            description:
                'Use the @/ alias for imports that leave the barrel, and relative paths inside it',
        },
        schema: [
            {
                type: 'object',
                properties: { srcRoot: { type: 'string' } },
                required: ['srcRoot'],
                additionalProperties: false,
            },
        ],
        messages: {
            useAlias:
                "'{{path}}' leaves this file's barrel: import it as '{{fixed}}'.",
            useRelative:
                "'{{path}}' is in this file's barrel: import it as '{{fixed}}'.",
        },
    },
    create(context) {
        const [{ srcRoot: givenRoot }] = context.options as [
            { srcRoot: string },
        ];
        const srcRoot = resolve(givenRoot);
        const fileDir = resolve(dirname(context.filename));
        if (!isInside(srcRoot, fileDir)) {
            return {};
        }

        const check = (node: StringNode | null | undefined) => {
            if (
                node?.type !== 'Literal' ||
                typeof node.value !== 'string' ||
                node.range === undefined
            ) {
                return;
            }
            const path = node.value;
            const isAlias = path.startsWith(ALIAS);
            if (!isAlias && !path.startsWith('.')) {
                return;
            }

            const target = isAlias
                ? join(srcRoot, path.slice(ALIAS.length))
                : resolve(fileDir, path);
            const relativeAllowed = mayImportRelatively(
                fileDir,
                target,
                srcRoot,
            );
            if (relativeAllowed !== isAlias) {
                return;
            }

            const fixed = isAlias
                ? toRelativePath(fileDir, target)
                : `${ALIAS}${toPosix(relative(srcRoot, target))}`;
            const { range } = node;
            context.report({
                loc: context.sourceCode.getLocFromIndex(range[0]),
                messageId: isAlias ? 'useRelative' : 'useAlias',
                data: { path, fixed },
                fix: (fixer) =>
                    fixer.replaceTextRange([range[0] + 1, range[1] - 1], fixed),
            });
        };

        return {
            ImportDeclaration: (node) => {
                check(node.source);
            },
            ExportNamedDeclaration: (node) => {
                check(node.source);
            },
            ExportAllDeclaration: (node) => {
                check(node.source);
            },
            ImportExpression: (node) => {
                check(node.source);
            },
            CallExpression: (node) => {
                const { callee } = node;
                if (
                    callee.type === 'MemberExpression' &&
                    callee.object.type === 'Identifier' &&
                    callee.object.name === 'vi' &&
                    callee.property.type === 'Identifier' &&
                    MODULE_PATH_CALLS.has(callee.property.name)
                ) {
                    check(node.arguments[0]);
                }
            },
            TSImportType: (node: unknown) => {
                check(importTypeSource(node));
            },
        };
    },
};
