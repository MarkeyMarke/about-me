import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ExperienceSection } from '../ExperienceSection';

describe('ExperienceSection', () => {
    test('switch between skills, work and education', async () => {
        const user = userEvent.setup();
        render(<ExperienceSection sectionRef={createRef()} />);

        const section = screen.getByRole('region', { name: 'Experience' });
        const tabs = within(section).getByRole('tablist', {
            name: 'Experience',
        });
        expect(
            within(tabs)
                .getAllByRole('tab')
                .map((tab) => tab.textContent),
        ).toEqual(['Skills', 'Work', 'Education']);
        expect(
            within(section).getByRole('heading', { name: 'JavaScript' }),
        ).toBeInTheDocument();

        await user.click(within(tabs).getByRole('tab', { name: 'Work' }));
        expect(
            within(section).getByRole('heading', { name: 'Veeva Systems' }),
        ).toBeInTheDocument();

        await user.click(within(tabs).getByRole('tab', { name: 'Education' }));
        expect(
            within(section).getByRole('heading', {
                name: 'San Jose State University',
            }),
        ).toBeInTheDocument();
    });
});
