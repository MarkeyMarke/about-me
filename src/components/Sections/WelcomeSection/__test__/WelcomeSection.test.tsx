import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { WelcomeSection } from '../WelcomeSection';

describe('WelcomeSection', () => {
    test('is the page title, with an About Me subheading', () => {
        render(<WelcomeSection sectionRef={createRef()} />);

        const section = screen.getByRole('region', {
            name: "Nice to meet you, I'm Mark",
        });
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
            "Nice to meet you, I'm Mark",
        );
        expect(
            screen.getByRole('heading', { level: 2, name: 'About Me' }),
        ).toBeInTheDocument();
        expect(section).toContainElement(
            screen.getByRole('img', { name: 'Profile of Mark Casapao' }),
        );
    });

    test('shows a quote of the day instead of Mark Twain', () => {
        render(<WelcomeSection sectionRef={createRef()} />);

        expect(screen.queryByText(/Mark Twain/)).not.toBeInTheDocument();
        expect(screen.getByText("Today's quote")).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'New quote' }),
        ).toBeInTheDocument();
    });

    test('link to LinkedIn, GitHub and email', () => {
        render(<WelcomeSection sectionRef={createRef()} />);

        expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
            'href',
            'https://www.linkedin.com/in/mkccasapao/',
        );
        expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
            'href',
            'https://github.com/MarkeyMarke',
        );
        expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
            'href',
            expect.stringMatching(/^mailto:/) as string,
        );
    });
});
