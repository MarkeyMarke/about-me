import { render, screen, within } from '@testing-library/react';
import { GameGrid } from '../GameGrid';

describe('GameGrid', () => {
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
            imageSrcSet: 'persona-5-royal.jpg 1x, persona-5-royal_2x.jpg 2x',
        },
    ];

    test('render one list item per game, in order', () => {
        render(<GameGrid games={games} />);

        const list = screen.getByRole('list');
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
        render(<GameGrid games={[]} />);

        const list = screen.getByRole('list');
        expect(within(list).queryAllByRole('listitem')).toHaveLength(0);
    });
});
