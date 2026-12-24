import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { NavBar } from '../NavBar';

vi.mock('@/utils/useIsDeviceNarrower');

const handleWallpaperToggle = vi.fn();

function TestNavBar({ isWallpaperPaused = false }) {
    return (
        <NavBar
            scrollSpyIndex={1}
            isWallpaperPaused={isWallpaperPaused}
            onWallpaperToggle={handleWallpaperToggle}
        />
    );
}

describe('NavBar', () => {
    afterEach(() => {
        handleWallpaperToggle.mockClear();
    });

    test.each([
        ['wide', false],
        ['narrow', true],
    ])('pause or play the background on a %s device', async (_, isNarrow) => {
        const user = userEvent.setup();
        vi.mocked(useIsDeviceNarrower).mockReturnValue(isNarrow);
        const { rerender } = render(<TestNavBar />);

        // On narrow devices the switch is in the menu, which stays open
        if (isNarrow) {
            await user.click(
                screen.getByRole('button', { name: 'Open navigation menu' }),
            );
        }
        const toggle = screen.getByRole('switch', {
            name: 'Moving background',
        });
        expect(toggle).toBeChecked();
        await user.click(toggle);
        expect(handleWallpaperToggle).toHaveBeenCalledOnce();

        rerender(<TestNavBar isWallpaperPaused />);
        expect(toggle).not.toBeChecked();
    });

    test('render wide device nav', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(false);
        render(<TestNavBar />);

        const nav = screen.getByRole('navigation', { name: 'Sections' });
        expect(nav).toHaveTextContent(/^MarkCasapao/);
        // The page's only h1 is in the welcome section.
        expect(within(nav).queryByRole('heading')).not.toBeInTheDocument();

        const navItems = within(nav).getAllByRole('link');
        const [welcome, experience, dnd, games, anime] = navItems as [
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
        ];

        expect(welcome).toHaveTextContent('Welcome');
        expect(welcome).toHaveAttribute('href', '#welcome');
        const welcomeIcon = within(welcome).getByRole('img', { hidden: true });
        expect(welcomeIcon).toHaveAttribute('data-icon', 'user-tie');

        expect(experience).toHaveTextContent('Experience');
        expect(experience).toHaveAttribute('href', '#experience');
        const experienceIcon = within(experience).getByRole('img', {
            hidden: true,
        });
        expect(experienceIcon).toHaveAttribute('data-icon', 'briefcase');

        expect(dnd).toHaveTextContent('Dungeons & Dragons');
        expect(dnd).toHaveAttribute('href', '#dnd');
        const dndIcon = within(dnd).getByRole('img', { hidden: true });
        expect(dndIcon).toHaveAttribute('data-icon', 'dragon');

        expect(games).toHaveTextContent('Video Games');
        expect(games).toHaveAttribute('href', '#game-dev');
        const gamesIcon = within(games).getByRole('img', { hidden: true });
        expect(gamesIcon).toHaveAttribute('data-icon', 'gamepad');

        expect(anime).toHaveTextContent('Anime');
        expect(anime).toHaveAttribute('href', '#anime');
        const animeIcon = within(anime).getByRole('img', { hidden: true });
        expect(animeIcon).toHaveAttribute('data-icon', 'tv');

        expect(experience).toHaveAttribute('aria-current', 'location');
        expect(welcome).not.toHaveAttribute('aria-current');
    });

    test('render narrow device nav', () => {
        vi.mocked(useIsDeviceNarrower).mockReturnValue(true);

        render(<TestNavBar />);

        const banner = screen.getByRole('banner');
        expect(banner).toHaveTextContent('MarkCasapao');
        expect(within(banner).queryByRole('heading')).not.toBeInTheDocument();

        const hamburgerButton = screen.getByRole('button', {
            name: 'Open navigation menu',
        });
        expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false');
        expect(hamburgerButton).toHaveAttribute('aria-haspopup', 'dialog');
        expect(
            within(hamburgerButton).getByRole('img', { hidden: true }),
        ).toHaveAttribute('data-icon', 'bars');
    });

    test('open side menu content', async () => {
        const user = userEvent.setup();
        vi.mocked(useIsDeviceNarrower).mockReturnValue(true);

        render(<TestNavBar />);

        const hamburgerButton = screen.getByRole('button', {
            name: 'Open navigation menu',
        });
        await user.click(hamburgerButton);

        const dialog = screen.getByRole('dialog', { name: 'Navigation menu' });
        expect(hamburgerButton).toHaveAttribute('aria-expanded', 'true');
        expect(hamburgerButton).toHaveAttribute('aria-controls', dialog.id);
        const nav = within(dialog).getByRole('navigation', {
            name: 'Sections',
        });
        const navItems = within(nav).getAllByRole('link');
        const [welcome, experience, dnd, games, anime] = navItems as [
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
            HTMLElement,
        ];

        expect(welcome).toHaveTextContent('Welcome');
        expect(welcome).toHaveAttribute('href', '#welcome');
        const welcomeIcon = within(welcome).getByRole('img', { hidden: true });
        expect(welcomeIcon).toHaveAttribute('data-icon', 'user-tie');

        expect(experience).toHaveTextContent('Experience');
        expect(experience).toHaveAttribute('href', '#experience');
        const experienceIcon = within(experience).getByRole('img', {
            hidden: true,
        });
        expect(experienceIcon).toHaveAttribute('data-icon', 'briefcase');

        expect(dnd).toHaveTextContent('Dungeons & Dragons');
        expect(dnd).toHaveAttribute('href', '#dnd');
        const dndIcon = within(dnd).getByRole('img', { hidden: true });
        expect(dndIcon).toHaveAttribute('data-icon', 'dragon');

        expect(games).toHaveTextContent('Video Games');
        expect(games).toHaveAttribute('href', '#game-dev');
        const gamesIcon = within(games).getByRole('img', { hidden: true });
        expect(gamesIcon).toHaveAttribute('data-icon', 'gamepad');

        expect(anime).toHaveTextContent('Anime');
        expect(anime).toHaveAttribute('href', '#anime');
        const animeIcon = within(anime).getByRole('img', { hidden: true });
        expect(animeIcon).toHaveAttribute('data-icon', 'tv');

        expect(experience).toHaveAttribute('aria-current', 'location');
        expect(welcome).not.toHaveAttribute('aria-current');

        await user.click(dnd);
        expect(hamburgerButton).toHaveAttribute('aria-expanded', 'false');
    });
});
