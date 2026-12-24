import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useIsDeviceNarrower } from '@/utils/useIsDeviceNarrower';
import { CoverGrid } from '../CoverGrid';
import type { Cover } from '../types';

vi.mock('@/utils/useIsDeviceNarrower');

// Answers like the real hook would on a viewport this wide.
const setViewportWidth = (width: number) => {
    vi.mocked(useIsDeviceNarrower).mockImplementation(
        (maxWidth) => width <= maxWidth,
    );
};

const makeGames = (count: number): Cover[] =>
    Array.from({ length: count }, (_, i) => ({
        id: `game-${i}`,
        title: `Game ${i}`,
        href: `https://store.steampowered.com/app/${i}/`,
        imageSrc: `game-${i}.jpg`,
        imageSrcSet: `game-${i}.jpg 1x, game-${i}_2x.jpg 2x`,
        siteName: 'Steam',
    }));

const getCardName = (i: number) => `Game ${i} on Steam (opens in a new tab)`;
const getCard = (i: number) =>
    screen.getByRole('link', { name: getCardName(i) });
const countCellsPerRow = () =>
    screen
        .getAllByRole('row')
        .map((row) => within(row).getAllByRole('gridcell').length);

describe('CoverGrid', () => {
    beforeEach(() => {
        setViewportWidth(1200);
    });

    test('render one cell per game, in order', () => {
        const games = [
            {
                id: 'ER',
                title: 'Elden Ring',
                href: 'https://store.steampowered.com/app/1245620/',
                imageSrc: 'elden-ring.jpg',
                imageSrcSet: 'elden-ring.jpg 1x, elden-ring_2x.jpg 2x',
                siteName: 'Steam',
            },
            {
                id: 'P5R',
                title: 'Persona 5 Royal',
                href: 'https://store.steampowered.com/app/1687950/',
                imageSrc: 'persona-5-royal.jpg',
                imageSrcSet:
                    'persona-5-royal.jpg 1x, persona-5-royal_2x.jpg 2x',
                siteName: 'Steam',
            },
        ];
        render(<CoverGrid covers={games} label="Favorite games" />);

        const grid = screen.getByRole('grid', { name: 'Favorite games' });
        const cells = within(grid).getAllByRole('gridcell');
        expect(cells).toHaveLength(2);

        const [eldenRing, persona] = cells as [HTMLElement, HTMLElement];
        expect(within(eldenRing).getByRole('link')).toHaveAttribute(
            'href',
            'https://store.steampowered.com/app/1245620/',
        );
        expect(within(eldenRing).getByText('Elden Ring')).toBeInTheDocument();
        expect(within(persona).getByRole('link')).toHaveAttribute(
            'href',
            'https://store.steampowered.com/app/1687950/',
        );
        expect(
            within(persona).getByText('Persona 5 Royal'),
        ).toBeInTheDocument();
    });

    test('render empty grid', () => {
        render(<CoverGrid covers={[]} label="Favorite games" />);

        const grid = screen.getByRole('grid');
        expect(within(grid).queryAllByRole('row')).toHaveLength(0);
    });

    test.each([
        ['wide screens', 1200, 3, [5, 5, 2]],
        ['narrow screens', 880, 3, [4, 4, 4]],
        ['phones', 600, 3, [3, 3, 3, 3]],
        ['phones with two columns', 600, 2, [2, 2, 2, 2, 2, 2]],
    ] as const)(
        'split the cards into rows on %s',
        (_, width, phoneColumns, cellsPerRow) => {
            setViewportWidth(width);
            render(
                <CoverGrid
                    covers={makeGames(12)}
                    label="Favorite games"
                    phoneColumns={phoneColumns}
                />,
            );

            expect(countCellsPerRow()).toEqual(cellsPerRow);
        },
    );

    test('take a single Tab stop', async () => {
        const user = userEvent.setup();
        render(
            <>
                <button type="button">Before</button>
                <CoverGrid covers={makeGames(6)} label="Favorite games" />
                <button type="button">After</button>
            </>,
        );

        expect(getCard(0)).toHaveAttribute('tabindex', '0');
        [1, 2, 3, 4, 5].forEach((i) => {
            expect(getCard(i)).toHaveAttribute('tabindex', '-1');
        });

        await user.click(screen.getByRole('button', { name: 'Before' }));
        await user.tab();
        expect(getCard(0)).toHaveFocus();
        await user.tab();
        expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    });

    // On a phone, three cards to a row: 0 1 2 / 3 4 5 / 6 7
    test.each([
        ['ArrowRight', 0, 1],
        ['ArrowRight', 2, 3],
        ['ArrowLeft', 3, 2],
        ['ArrowDown', 1, 4],
        ['ArrowUp', 5, 2],
        ['Home', 4, 3],
        ['End', 3, 5],
        ['End', 6, 7],
        ['Control>}{Home', 4, 0],
        ['Control>}{End', 1, 7],
    ])('%s from card %i moves to card %i', async (key, from, to) => {
        const user = userEvent.setup();
        setViewportWidth(400);
        render(<CoverGrid covers={makeGames(8)} label="Favorite games" />);
        getCard(from).focus();

        await user.keyboard(`{${key}}`);

        expect(getCard(to)).toHaveFocus();
        expect(getCard(to)).toHaveAttribute('tabindex', '0');
        expect(getCard(from)).toHaveAttribute('tabindex', '-1');
    });

    test.each([
        ['ArrowLeft', 0],
        ['ArrowUp', 1],
        ['ArrowRight', 7],
        ['ArrowDown', 5],
    ])('%s at the edge of the grid stays on card %i', async (key, at) => {
        const user = userEvent.setup();
        setViewportWidth(400);
        render(<CoverGrid covers={makeGames(8)} label="Favorite games" />);
        getCard(at).focus();

        await user.keyboard(`{${key}}`);

        expect(getCard(at)).toHaveFocus();
    });

    test('ignore other keys', async () => {
        const user = userEvent.setup();
        render(<CoverGrid covers={makeGames(6)} label="Favorite games" />);
        getCard(2).focus();

        await user.keyboard('a');
        await user.keyboard('{Control>}a{/Control}');

        expect(getCard(2)).toHaveFocus();
    });

    test('come back to the last focused card', async () => {
        const user = userEvent.setup();
        render(
            <>
                <CoverGrid covers={makeGames(6)} label="Favorite games" />
                <button type="button">After</button>
            </>,
        );
        getCard(0).focus();
        await user.keyboard('{ArrowDown}');

        await user.tab();
        await user.tab({ shift: true });

        expect(getCard(5)).toHaveFocus();
    });
});
