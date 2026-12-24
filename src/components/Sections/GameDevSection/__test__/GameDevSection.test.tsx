import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { GameDevSection } from '../GameDevSection';
import { FAVORITE_GAMES } from '../constants/favoriteGames';

vi.mock('@/utils/useIsDeviceNarrower');

describe('GameDevSection', () => {
    beforeEach(() => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(false);
    });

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

    test('reach the avatar after the text on narrow screens', async () => {
        const user = userEvent.setup();
        vi.mocked(useIsDeviceNarrower).mockReturnValue(true);
        renderSection();

        await user.tab();
        expect(screen.getByRole('link', { name: 'Unity' })).toHaveFocus();
        await user.tab();
        expect(screen.getByRole('link', { name: 'Steam' })).toHaveFocus();
        await user.tab();
        expect(
            screen.getByRole('link', {
                name: "More info: Mark's Steam profile",
            }),
        ).toHaveFocus();
    });

    test('render a store link for every favorite game', () => {
        renderSection();

        expect(
            screen.getByRole('heading', { name: 'Favorite Games' }),
        ).toBeInTheDocument();

        const cells = within(
            screen.getByRole('grid', { name: 'Favorite games' }),
        ).getAllByRole('gridcell');
        expect(cells).toHaveLength(FAVORITE_GAMES.length);

        FAVORITE_GAMES.forEach(({ title, siteName, href }, index) => {
            expect(
                within(cells[index] as HTMLElement).getByRole('link', {
                    name: `${title} on ${siteName} (opens in a new tab)`,
                }),
            ).toHaveAttribute('href', href);
        });
    });

    test('name a game that is not on Steam after the store it opens', () => {
        renderSection();

        expect(
            screen.getByRole('link', {
                name: 'Unicorn Overlord on Nintendo (opens in a new tab)',
            }),
        ).toHaveAttribute(
            'href',
            'https://www.nintendo.com/us/store/products/unicorn-overlord-switch/',
        );
        expect(
            screen.getByRole('link', {
                name: "Baldur's Gate 3 on Steam (opens in a new tab)",
            }),
        ).toHaveAttribute(
            'href',
            'https://store.steampowered.com/app/1086940/',
        );
    });
});
