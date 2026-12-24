import { act, render, screen } from '@testing-library/react';
import { App } from '../App';

const scrollIntoView = vi.fn();

describe('App', () => {
    beforeEach(() => {
        scrollIntoView.mockClear();
        Element.prototype.scrollIntoView = scrollIntoView;
    });

    afterEach(() => {
        window.history.replaceState(null, '', '/');
        vi.useRealTimers();
    });

    test('show the nav and every section, under one h1', () => {
        render(<App />);

        expect(screen.getByRole('main')).toBeInTheDocument();
        expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
        ['Experience', 'Dungeons & Dragons', 'Video Games', 'Anime'].forEach(
            (name) => {
                expect(
                    screen.getByRole('heading', { level: 2, name }),
                ).toBeInTheDocument();
            },
        );
    });

    test('scroll to the section in the URL on load', () => {
        vi.useFakeTimers();
        window.history.replaceState(null, '', '/#dnd');
        render(<App />);

        act(() => {
            vi.runAllTimers();
        });

        expect(scrollIntoView).toHaveBeenCalledWith(true);
    });

    test('ignore a hash that matches no section', () => {
        vi.useFakeTimers();
        window.history.replaceState(null, '', '/#nowhere');
        render(<App />);

        act(() => {
            vi.runAllTimers();
        });

        expect(scrollIntoView).not.toHaveBeenCalled();
    });

    test.each(['/#', '/#123', '/#a=b'])(
        'show the page when the hash is not a valid CSS selector: %s',
        (url) => {
            window.history.replaceState(null, '', url);
            render(<App />);

            expect(screen.getByRole('main')).toBeInTheDocument();
        },
    );
});
