import { createRef } from 'react';
import { act, render, screen } from '@testing-library/react';
import { WelcomeSection } from '../WelcomeSection';
import { getProfilePictureSrc } from '../utils/getProfilePictureSrc';

vi.mock('../utils/getProfilePictureSrc');

const LIVE_AVATAR =
    'https://avatars.githubusercontent.com/u/32396474?v=4&s=400';

// Like the real helper, every call gets the same promise
const mockProfilePicture = (src: string | null) => {
    vi.mocked(getProfilePictureSrc).mockReturnValue(Promise.resolve(src));
};

// Waits for the next task, after answered promises have settled
const waitForNextTask = () =>
    new Promise((resolve) => {
        setTimeout(resolve, 0);
    });

// Renders and lets an already-loaded picture show
const renderSection = async () => {
    await act(async () => {
        render(<WelcomeSection sectionRef={createRef()} />);
        await waitForNextTask();
    });
};

const getProfilePicture = () =>
    screen.getByRole('img', { name: 'Profile of Mark Casapao' });

describe('WelcomeSection', () => {
    beforeEach(() => {
        mockProfilePicture(LIVE_AVATAR);
    });

    test('is the page title, with an About Me subheading', async () => {
        await renderSection();

        const section = screen.getByRole('region', {
            name: "Nice to meet you, I'm Mark",
        });
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
            "Nice to meet you, I'm Mark",
        );
        expect(
            screen.getByRole('heading', { level: 2, name: 'About Me' }),
        ).toBeInTheDocument();
        expect(section).toContainElement(getProfilePicture());
    });

    test('mark the profile picture busy while it loads', () => {
        vi.mocked(getProfilePictureSrc).mockReturnValue(
            new Promise<never>(() => {
                // Never loads
            }),
        );

        render(<WelcomeSection sectionRef={createRef()} />);

        expect(getProfilePicture()).toHaveAttribute('aria-busy', 'true');
    });

    test('show the picture that loaded', async () => {
        await renderSection();

        expect(getProfilePicture()).toHaveAttribute('src', LIVE_AVATAR);
        expect(getProfilePicture()).not.toHaveAttribute('aria-busy');
    });

    test('show a plain disc when no picture loads', async () => {
        mockProfilePicture(null);

        await renderSection();

        expect(getProfilePicture()).not.toHaveAttribute('src');
        expect(getProfilePicture()).not.toHaveAttribute('aria-busy');
    });

    test('show a quote of the day instead of Mark Twain', async () => {
        await renderSection();

        expect(screen.queryByText(/Mark Twain/)).not.toBeInTheDocument();
        expect(screen.getByText('Quote of the day')).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'New quote' }),
        ).toBeInTheDocument();
    });

    test('link to LinkedIn, GitHub and email', async () => {
        await renderSection();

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
