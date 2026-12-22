import { render, screen, within } from '@testing-library/react';
import { EDUCATION } from '../constants/education';
import { WORK_EXPERIENCE } from '../constants/workExperience';
import { EducationPanel } from '../EducationPanel';
import { EducationPanelSection } from '../EducationPanelSection';
import { WorkPanel } from '../WorkPanel';

describe('WorkPanel', () => {
    test('show every job with each role, its dates and highlights', () => {
        render(<WorkPanel />);

        WORK_EXPERIENCE.forEach(({ company, href, roles }) => {
            const section = screen.getByRole('article', { name: company });
            expect(
                within(section).getByRole('link', {
                    name: `More info: ${company}`,
                }),
            ).toHaveAttribute('href', href);
            roles.forEach(({ title, dates, highlights }) => {
                expect(within(section).getByText(title)).toBeInTheDocument();
                expect(within(section).getByText(dates)).toBeInTheDocument();
                highlights.forEach((highlight) => {
                    expect(
                        within(section).getByText(highlight),
                    ).toBeInTheDocument();
                });
            });
        });
    });

    test('list the roles of a job with promotions in order, newest first', () => {
        render(<WorkPanel />);

        WORK_EXPERIENCE.filter(({ roles }) => roles.length > 1).forEach(
            ({ company, roles }) => {
                const timeline = screen.getByRole('list', {
                    name: `Roles at ${company}`,
                });
                const titles = roles.map(({ title }) => title);
                // Matches each title's own text, in page order
                const shownTitles = within(timeline)
                    .getAllByText((text) => titles.includes(text))
                    .map(({ textContent }) => textContent);
                expect(shownTitles).toEqual(titles);
            },
        );
    });

    test('show a job with one role without a role list', () => {
        render(<WorkPanel />);

        WORK_EXPERIENCE.filter(({ roles }) => roles.length === 1).forEach(
            ({ company }) => {
                expect(
                    screen.queryByRole('list', { name: `Roles at ${company}` }),
                ).not.toBeInTheDocument();
            },
        );
    });
});

describe('EducationPanel', () => {
    test('show every school with its degree, year, GPA and grouped items', () => {
        render(<EducationPanel />);

        EDUCATION.forEach(
            ({ name, href, degree, classYear, gpa, honors, activities }) => {
                const section = screen.getByRole('article', { name });
                expect(
                    within(section).getByRole('link', {
                        name: `More info: ${name}`,
                    }),
                ).toHaveAttribute('href', href);
                expect(within(section).getByText(degree)).toBeInTheDocument();
                expect(
                    within(section).getByText(
                        `Class of ${String(classYear)} · GPA ${gpa}`,
                    ),
                ).toBeInTheDocument();

                const groups = [
                    { label: 'Honors', items: honors },
                    { label: 'Activities', items: activities },
                ].filter(({ items }) => items.length > 0);
                groups.forEach(({ label, items }) => {
                    expect(
                        within(section).getByRole('heading', {
                            level: 4,
                            name: label,
                        }),
                    ).toBeInTheDocument();
                    const list = within(section).getByRole('list', {
                        name: label,
                    });
                    items.forEach((item) => {
                        expect(
                            within(list).getByText(item.name),
                        ).toBeInTheDocument();
                        expect(
                            within(list).getByText(item.description),
                        ).toBeInTheDocument();
                    });
                });
            },
        );
    });

    test('hide a group with no items', () => {
        render(
            <EducationPanelSection
                school={{
                    id: 'school',
                    name: 'Some School',
                    href: 'https://example.com/',
                    logo: 'logo.png',
                    logoAltText: 'Some School logo',
                    degree: 'Some Degree',
                    classYear: 2000,
                    gpa: '4.00',
                    honors: [
                        { id: 'honor', name: 'An Honor', description: 'why' },
                    ],
                    activities: [],
                }}
            />,
        );

        expect(
            screen.queryByRole('heading', { name: 'Activities' }),
        ).not.toBeInTheDocument();
        expect(
            screen.queryByRole('list', { name: 'Activities' }),
        ).not.toBeInTheDocument();
        expect(
            screen.getByRole('list', { name: 'Honors' }),
        ).toBeInTheDocument();
    });
});
