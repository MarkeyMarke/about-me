import { render, screen, within } from '@testing-library/react';
import { EDUCATION } from '../../../../constants/data/education';
import { WORK_EXPERIENCE } from '../../../../constants/data/workExperience';
import { EducationPanel } from '../EducationPanel';
import { WorkPanel } from '../WorkPanel';

describe('WorkPanel', () => {
    test('show every job with its role, dates and highlights', () => {
        render(<WorkPanel />);

        WORK_EXPERIENCE.forEach(
            ({ company, href, role, dates, highlights }) => {
                const section = screen
                    .getByRole('heading', { name: company })
                    .closest('section') as HTMLElement;
                expect(within(section).getByRole('link')).toHaveAttribute(
                    'href',
                    href,
                );
                expect(within(section).getByText(role)).toBeInTheDocument();
                expect(within(section).getByText(dates)).toBeInTheDocument();
                expect(within(section).getAllByRole('listitem')).toHaveLength(
                    highlights.length,
                );
            },
        );
    });
});

describe('EducationPanel', () => {
    test('show every school with its summary and honors', () => {
        render(<EducationPanel />);

        EDUCATION.forEach(({ name, href, summary, honors }) => {
            const section = screen
                .getByRole('heading', { name })
                .closest('section') as HTMLElement;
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
