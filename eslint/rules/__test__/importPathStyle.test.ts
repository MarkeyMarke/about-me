// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { RuleTester } from 'eslint';
import tseslint from 'typescript-eslint';
import { importPathStyle } from '../importPathStyle';

// A small src: Feature and Other are barrels, Feature/Nested is a barrel
// inside Feature, and utils is a project-wide folder with no barrel.
const srcRoot = fileURLToPath(
    new URL('fixtures/importPaths/src', import.meta.url),
);
const options = [{ srcRoot }];
const toSrcPath = (path: string) => `${srcRoot}/${path}`;

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        parser: tseslint.parser,
    },
});

ruleTester.run('import-path-style', importPathStyle, {
    valid: [
        {
            name: 'relative inside a barrel, nested barrels and tests included',
            filename: toSrcPath('Feature/__test__/Part.test.tsx'),
            options,
            code: `
                import { Part } from '../Part';
                import { Inner } from '../Nested';
                import styles from '../__styles__/Part.module.scss';
            `,
        },
        {
            name: 'a nested barrel reaching its parent relatively',
            filename: toSrcPath('Feature/Nested/Inner.tsx'),
            options,
            code: "import type { Thing } from '../types';",
        },
        {
            name: 'the alias for other barrels and project-wide folders',
            filename: toSrcPath('Feature/Part.tsx'),
            options,
            code: `
                import { Other } from '@/Other';
                import { helper } from '@/utils/helper';
                export { helper } from '@/utils/helper';
            `,
        },
        {
            name: 'a file in no barrel reaching its own folder relatively',
            filename: toSrcPath('utils/__test__/helper.test.ts'),
            options,
            code: `
                import { helper } from '../helper';
                vi.mock('../helper');
            `,
        },
        {
            name: 'packages and files outside src are left alone',
            filename: toSrcPath('Feature/Part.tsx'),
            options,
            code: "import { useState } from 'react';",
        },
        {
            name: 'files outside src are not checked',
            filename: fileURLToPath(
                new URL('fixtures/Sample.tsx', import.meta.url),
            ),
            options,
            code: "import { helper } from './importPaths/src/utils/helper';",
        },
    ],
    invalid: [
        {
            name: 'a relative path into another barrel',
            filename: toSrcPath('Feature/Part.tsx'),
            options,
            code: "import { Other } from '../Other';",
            output: "import { Other } from '@/Other';",
            errors: [{ messageId: 'useAlias' }],
        },
        {
            name: 'a relative path to a project-wide folder, in every form',
            filename: toSrcPath('Feature/__test__/Part.test.tsx'),
            options,
            code: `
                import { helper } from '../../utils/helper';
                export * from '../../utils/helper';
                vi.mock('../../utils/helper');
                const later = import('../../utils/helper');
                type Helper = typeof import('../../utils/helper');
            `,
            output: `
                import { helper } from '@/utils/helper';
                export * from '@/utils/helper';
                vi.mock('@/utils/helper');
                const later = import('@/utils/helper');
                type Helper = typeof import('@/utils/helper');
            `,
            errors: Array.from({ length: 5 }, () => ({
                messageId: 'useAlias',
            })),
        },
        {
            name: 'a file in no barrel reaching a barrel beside it',
            filename: toSrcPath('Root.tsx'),
            options,
            code: "import { Other } from './Other';",
            output: "import { Other } from '@/Other';",
            errors: [{ messageId: 'useAlias' }],
        },
        {
            name: 'the alias inside a barrel',
            filename: toSrcPath('Feature/Part.tsx'),
            options,
            code: `
                import { Inner } from '@/Feature/Nested';
                import { Part } from '@/Feature/Part';
            `,
            output: `
                import { Inner } from './Nested';
                import { Part } from './Part';
            `,
            errors: [
                { messageId: 'useRelative' },
                { messageId: 'useRelative' },
            ],
        },
        {
            name: 'the alias to reach upward inside a barrel',
            filename: toSrcPath('Feature/Nested/Inner.tsx'),
            options,
            code: "import type { Thing } from '@/Feature/types';",
            output: "import type { Thing } from '../types';",
            errors: [{ messageId: 'useRelative' }],
        },
        {
            name: 'the alias for a file in no barrel reaching its own folder',
            filename: toSrcPath('utils/other.ts'),
            options,
            code: "import { helper } from '@/utils/helper';",
            output: "import { helper } from './helper';",
            errors: [{ messageId: 'useRelative' }],
        },
    ],
});
