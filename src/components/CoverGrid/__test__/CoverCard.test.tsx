import { render, screen, within } from '@testing-library/react';
import { CoverCard } from '../CoverCard';

describe('CoverCard', () => {
    const props = {
        title: 'Elden Ring',
        href: 'https://store.steampowered.com/app/1245620/',
        imageSrc:
            'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_600x900.jpg',
        imageSrcSet: 'cover.jpg 1x, cover_2x.jpg 2x',
    };

    const renderCard = () =>
        render(
            <CoverCard
                title={props.title}
                href={props.href}
                imageSrc={props.imageSrc}
                imageSrcSet={props.imageSrcSet}
                siteName="Steam"
            />,
        );

    test('render link to the store page in a new tab', () => {
        renderCard();

        const link = screen.getByRole('link', {
            name: 'Elden Ring on Steam (opens in a new tab)',
        });
        expect(link).toHaveAttribute('href', props.href);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    test('render cover image', () => {
        renderCard();

        // alt="" keeps the decorative cover out of the link's accessible name,
        // so the image is exposed with the presentation role instead of img
        const image = screen.getByRole('presentation');
        expect(image).toHaveAttribute('src', props.imageSrc);
        expect(image).toHaveAttribute('srcset', props.imageSrcSet);
        expect(image).toHaveAttribute('alt', '');
        expect(image).toHaveAttribute('loading', 'lazy');
    });

    test('render title overlay', () => {
        renderCard();

        const link = screen.getByRole('link');
        expect(within(link).getByText('Elden Ring')).toBeInTheDocument();
    });

    test('name the link after the site it opens', () => {
        render(
            <CoverCard
                title="Frieren"
                href="https://anilist.co/anime/154587"
                imageSrc="frieren.jpg"
                imageSrcSet="frieren.jpg 1x, frieren_2x.jpg 2x"
                siteName="AniList"
            />,
        );

        expect(
            screen.getByRole('link', {
                name: 'Frieren on AniList (opens in a new tab)',
            }),
        ).toBeInTheDocument();
    });
});
