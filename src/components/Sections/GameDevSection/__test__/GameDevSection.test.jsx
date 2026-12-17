import { render, screen, within } from '@testing-library/react';
import GameDevSection from '../GameDevSection';
import FAVORITE_GAMES from '../../../../constants/favoriteGames';

describe('GameDevSection', () => {
    const renderSection = () =>
        render(<GameDevSection sectionRef={{ current: null }} />);

    test('render Unity intro', () => {
        renderSection();

        expect(
            screen.getByRole('heading', { name: 'My Passion For Games' }),
        ).toBeInTheDocument();
        expect(screen.getByAltText('Unity logo')).toBeInTheDocument();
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

        items.forEach((item, index) => {
            const { title, steamAppId } = FAVORITE_GAMES[index];
            expect(
                within(item).getByRole('link', {
                    name: `${title} on Steam (opens in a new tab)`,
                }),
            ).toHaveAttribute(
                'href',
                `https://store.steampowered.com/app/${steamAppId}/`,
            );
        });
    });
});
