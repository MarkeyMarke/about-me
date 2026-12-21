import { render, screen, within } from '@testing-library/react';
import { EDUCATION } from '../../../../constants/data/education';
import { WORK_EXPERIENCE } from '../../../../constants/data/workExperience';
import { EducationPanel } from '../EducationPanel';
import { WorkPanel } from '../WorkPanel';

describe('WorkPanel', () => {
    test('show every job with each role, its dates and highlights', () => {
        render(<WorkPanel />);

        WORK_EXPERIENCE.forEach(({ company, href, roles }) => {
            const section = screen.getByRole('article', { name: company });
            expect(within(section).getByRole('link')).toHaveAttribute(
                'href',
                href,
            );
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
    test('show every school with its summary and honors', () => {
        render(<EducationPanel />);

        EDUCATION.forEach(({ name, href, summary, honors }) => {
            const section = screen.getByRole('article', { name });
            expect(within(section).getByRole('link')).toHaveAttribute(
                'href',
                href,
            );
            expect(within(section).getByText(summary)).toBeInTheDocument();
            honors.forEach(({ term, description }) => {
                expect(within(section).getByText(term)).toBeInTheDocument();
                expect(
                    within(section).getByText(description),
                ).toBeInTheDocument();
            });
        });
    });
});
