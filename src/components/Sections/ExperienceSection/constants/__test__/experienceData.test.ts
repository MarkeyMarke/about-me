import { EDUCATION } from '../education';
import { SKILLS } from '../skills';
import { WORK_EXPERIENCE } from '../workExperience';

const getIds = (items: readonly { id: string }[]) => items.map(({ id }) => id);

const keyLists: [string, string[]][] = [
    ['skills', getIds(SKILLS)],
    ['work experience', getIds(WORK_EXPERIENCE)],
    ['education', getIds(EDUCATION)],
    // Role titles and bullets have no id: their text is the React key
    ...SKILLS.map(({ title, items }): [string, string[]] => [
        `${title} bullets`,
        items,
    ]),
    ...WORK_EXPERIENCE.flatMap(({ company, roles }) =>
        roles.map(({ title, highlights }): [string, string[]] => [
            `${company} ${title} bullets`,
            highlights,
        ]),
    ),
    ...WORK_EXPERIENCE.map(({ company, roles }): [string, string[]] => [
        `${company} roles`,
        roles.map(({ title }) => title),
    ]),
    ...EDUCATION.map(({ name, honors, activities }): [string, string[]] => [
        `${name} honors and activities`,
        getIds([...honors, ...activities]),
    ]),
];

describe('experience data', () => {
    test.each(keyLists)('no two entries in %s share a React key', (_, list) => {
        expect(new Set(list).size).toBe(list.length);
    });

    test('every skill, job and school has bullet points', () => {
        SKILLS.forEach(({ items }) => {
            expect(items.length).toBeGreaterThan(0);
        });
        WORK_EXPERIENCE.flatMap(({ roles }) => roles).forEach(
            ({ highlights }) => {
                expect(highlights.length).toBeGreaterThan(0);
            },
        );
        EDUCATION.forEach(({ honors, activities }) => {
            expect(honors.length + activities.length).toBeGreaterThan(0);
        });
    });
});
