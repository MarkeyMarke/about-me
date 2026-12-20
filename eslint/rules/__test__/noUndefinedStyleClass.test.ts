// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { RuleTester } from 'eslint';
import { noUndefinedStyleClass } from '../noUndefinedStyleClass';

const projectRoot = fileURLToPath(new URL('../../..', import.meta.url));
const filename = fileURLToPath(new URL('fixtures/Sample.tsx', import.meta.url));
const options = [{ loadPaths: [projectRoot] }];

const ruleTester = new RuleTester({
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
});

ruleTester.run('no-undefined-style-class', noUndefinedStyleClass, {
    valid: [
        {
            name: 'classes at any depth, in camelCase like Vite gives them',
            filename,
            options,
            code: `
                import styles from './Sample.module.scss';
                export const names = [
                    styles.imageLink,
                    styles.innerPart,
                    styles.narrowOnly,
                    styles.fadeIn,
                ];
            `,
        },
        {
            name: 'other objects with a missing property',
            filename,
            options,
            code: `
                import styles from './Sample.module.scss';
                const other = {};
                export const names = [other.imageLnk, styles[other.key]];
            `,
        },
        {
            name: 'stylesheets that are not CSS modules',
            filename,
            options,
            code: `import './global.scss';`,
        },
    ],
    invalid: [
        {
            name: 'a misspelled class',
            filename,
            options,
            code: `
                import styles from './Sample.module.scss';
                export const name = styles.imageLnk;
            `,
            errors: [
                {
                    messageId: 'unknownClass',
                    data: { name: 'imageLnk', file: './Sample.module.scss' },
                },
            ],
        },
        {
            name: 'a stylesheet imported under another name',
            filename,
            options,
            code: `
                import sheet from './Sample.module.scss';
                export const name = sheet.imageLnk;
            `,
            errors: [{ messageId: 'unknownClass' }],
        },
        {
            name: 'text that only looks like a class, in comments and URLs',
            filename,
            options,
            code: `
                import styles from './Sample.module.scss';
                export const names = [styles.commentedOut, styles.png];
            `,
            errors: [
                { messageId: 'unknownClass' },
                { messageId: 'unknownClass' },
            ],
        },
        {
            name: 'a stylesheet that does not compile, instead of skipping it',
            filename,
            options,
            code: `
                import styles from './Missing.module.scss';
                export const name = styles.anything;
            `,
            errors: [{ messageId: 'unreadableStylesheet' }],
        },
    ],
});
