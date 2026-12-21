import { EDUCATION } from '../education';
import { SKILLS } from '../skills';
import { WORK_EXPERIENCE } from '../workExperience';

const ids = (items: readonly { id: string }[]) => items.map(({ id }) => id);

const idLists: [string, string[]][] = [
    ['skills', ids(SKILLS)],
    ['work experience', ids(WORK_EXPERIENCE)],
    ['education', ids(EDUCATION)],
    // Role titles are keys, so they must be unique within a job
    ...WORK_EXPERIENCE.map(({ company, roles }): [string, string[]] => [
        `${company} roles`,
        roles.map(({ title }) => title),
    ]),
    ...EDUCATION.map(({ name, honors }): [string, string[]] => [
        `${name} honors`,
        ids(honors),
    ]),
];

describe('experience data', () => {
    test.each(idLists)('every entry in %s has a unique id', (_, list) => {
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
        EDUCATION.forEach(({ honors }) => {
            expect(honors.length).toBeGreaterThan(0);
        });
    });
});
