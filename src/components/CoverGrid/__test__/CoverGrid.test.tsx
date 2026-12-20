import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CoverGrid, type Cover } from '../CoverGrid';
import styles from '../__styles__/CoverGrid.module.scss';

const { twoPhoneColumns } = styles as Record<'twoPhoneColumns', string>;

const makeGames = (count: number): Cover[] =>
    Array.from({ length: count }, (_, i) => ({
        id: `game-${i}`,
        title: `Game ${i}`,
        href: `https://store.steampowered.com/app/${i}/`,
        imageSrc: `game-${i}.jpg`,
        imageSrcSet: `game-${i}.jpg 1x, game-${i}_2x.jpg 2x`,
    }));

const cardName = (i: number) => `Game ${i} on Steam (opens in a new tab)`;
const card = (i: number) => screen.getByRole('link', { name: cardName(i) });

// jsdom has no layout, so place the list items in rows of `columns` by hand.
const layOutInRows = (columns: number) => {
    screen.getAllByRole('listitem').forEach((item, i) => {
        Object.defineProperty(item, 'offsetTop', {
            configurable: true,
            value: Math.floor(i / columns) * 100,
        });
    });
};

describe('CoverGrid', () => {
    test('render one list item per game, in order', () => {
        const games = [
            {
                id: 'ER',
                title: 'Elden Ring',
                href: 'https://store.steampowered.com/app/1245620/',
                imageSrc: 'elden-ring.jpg',
                imageSrcSet: 'elden-ring.jpg 1x, elden-ring_2x.jpg 2x',
            },
            {
                id: 'P5R',
                title: 'Persona 5 Royal',
                href: 'https://store.steampowered.com/app/1687950/',
                imageSrc: 'persona-5-royal.jpg',
                imageSrcSet:
                    'persona-5-royal.jpg 1x, persona-5-royal_2x.jpg 2x',
            },
        ];
        render(
            <CoverGrid
                covers={games}
                label="Favorite games"
                siteName="Steam"
            />,
        );

        const list = screen.getByRole('list', { name: 'Favorite games' });
        const items = within(list).getAllByRole('listitem');
        expect(items).toHaveLength(2);

        const [eldenRing, persona] = items as [HTMLElement, HTMLElement];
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

    test('render empty list', () => {
        render(
            <CoverGrid covers={[]} label="Favorite games" siteName="Steam" />,
        );

        const list = screen.getByRole('list');
        expect(within(list).queryAllByRole('listitem')).toHaveLength(0);
    });

    test('take a single Tab stop', async () => {
        render(
            <>
                <button type="button">Before</button>
                <CoverGrid
                    covers={makeGames(6)}
                    label="Favorite games"
                    siteName="Steam"
                />
                <button type="button">After</button>
            </>,
        );

        expect(card(0)).toHaveAttribute('tabindex', '0');
        [1, 2, 3, 4, 5].forEach((i) => {
            expect(card(i)).toHaveAttribute('tabindex', '-1');
        });

        await userEvent.click(screen.getByRole('button', { name: 'Before' }));
        await userEvent.tab();
        expect(card(0)).toHaveFocus();
        await userEvent.tab();
        expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    });

    test.each([
        ['ArrowRight', 0, 1],
        ['ArrowRight', 2, 3],
        ['ArrowLeft', 4, 3],
        ['ArrowDown', 1, 4],
        ['ArrowUp', 5, 2],
        ['Home', 4, 0],
        ['End', 1, 5],
    ])('%s from card %i moves to card %i', async (key, from, to) => {
        render(
            <CoverGrid
                covers={makeGames(6)}
                label="Favorite games"
                siteName="Steam"
            />,
        );
        layOutInRows(3);
        card(from).focus();

        await userEvent.keyboard(`{${key}}`);

        expect(card(to)).toHaveFocus();
        expect(card(to)).toHaveAttribute('tabindex', '0');
        expect(card(from)).toHaveAttribute('tabindex', '-1');
    });

    test.each([
        ['ArrowLeft', 0],
        ['ArrowUp', 1],
        ['ArrowRight', 5],
        ['ArrowDown', 4],
    ])('%s at the edge of the grid stays on card %i', async (key, at) => {
        render(
            <CoverGrid
                covers={makeGames(6)}
                label="Favorite games"
                siteName="Steam"
            />,
        );
        layOutInRows(3);
        card(at).focus();

        await userEvent.keyboard(`{${key}}`);

        expect(card(at)).toHaveFocus();
    });

    test('ignore other keys', async () => {
        render(
            <CoverGrid
                covers={makeGames(6)}
                label="Favorite games"
                siteName="Steam"
            />,
        );
        card(2).focus();

        await userEvent.keyboard('a');

        expect(card(2)).toHaveFocus();
    });

    test('come back to the last focused card', async () => {
        render(
            <>
                <CoverGrid
                    covers={makeGames(6)}
                    label="Favorite games"
                    siteName="Steam"
                />
                <button type="button">After</button>
            </>,
        );
        layOutInRows(3);
        card(0).focus();
        await userEvent.keyboard('{ArrowDown}');

        await userEvent.tab();
        await userEvent.tab({ shift: true });

        expect(card(3)).toHaveFocus();
    });

    test('use two columns on phones when asked', () => {
        render(
            <CoverGrid
                covers={makeGames(2)}
                label="Favorite anime"
                siteName="AniList"
                phoneColumns={2}
            />,
        );

        expect(screen.getByRole('list')).toHaveClass(twoPhoneColumns);
    });

    test('use three columns on phones by default', () => {
        render(
            <CoverGrid
                covers={makeGames(2)}
                label="Favorite games"
                siteName="Steam"
            />,
        );

        expect(screen.getByRole('list')).not.toHaveClass(twoPhoneColumns);
    });
});
