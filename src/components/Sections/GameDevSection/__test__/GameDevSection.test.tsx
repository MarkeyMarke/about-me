import { render, screen, within } from '@testing-library/react';
import { GameDevSection } from '../GameDevSection';
import { FAVORITE_GAMES } from '../constants/favoriteGames';

describe('GameDevSection', () => {
    const renderSection = () =>
        render(<GameDevSection sectionRef={{ current: null }} />);

    test('render the intro with a link to my Steam profile', () => {
        renderSection();

        expect(
            screen.getByRole('heading', { name: 'Why I Play Games' }),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('link', {
                name: "More info: Mark's Steam profile",
            }),
        ).toHaveAttribute('href', 'https://steamcommunity.com/id/finaistar/');
        expect(
            screen.queryByRole('link', { name: 'Unity logo' }),
        ).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Unity' })).toHaveAttribute(
            'href',
            'https://unity.com/',
        );
        expect(screen.getByRole('link', { name: 'Steam' })).toHaveAttribute(
            'href',
            'https://store.steampowered.com/app/1550430/Shooty/',
        );
    });

    test('render a store link for every favorite game', () => {
        renderSection();

        expect(
            screen.getByRole('heading', { name: 'Favorite Games' }),
        ).toBeInTheDocument();

        const items = within(screen.getByRole('list')).getAllByRole('listitem');
        expect(items).toHaveLength(FAVORITE_GAMES.length);

        FAVORITE_GAMES.forEach(({ title, steamAppId }, index) => {
            expect(
                within(items[index] as HTMLElement).getByRole('link', {
                    name: `${title} on Steam (opens in a new tab)`,
                }),
            ).toHaveAttribute(
                'href',
                `https://store.steampowered.com/app/${steamAppId}/`,
            );
        });
    });
});
