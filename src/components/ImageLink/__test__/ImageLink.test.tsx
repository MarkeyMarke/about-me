import { act, render, screen, within } from '@testing-library/react';
import type { ReactElement } from 'react';
import { ImageLink } from '../ImageLink';
import sjsuLogo from '../../../images/sjsuLogo.png';

// Renders, then lets an image promise that has already settled show
const renderSettled = async (ui: ReactElement) => {
    await act(async () => {
        render(ui);
        await Promise.resolve();
    });
};

describe('ImageLink', () => {
    test('render content', () => {
        const { container } = render(
            <ImageLink
                href="#anHref"
                subText="Sub text"
                image={sjsuLogo}
                imageAltText="Alt text"
            />,
        );
        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('href', '#anHref');
        expect(within(link).getByRole('img')).toHaveAttribute(
            'alt',
            'Alt text',
        );
        expect(container).toHaveTextContent('Sub text');
    });

    test('stand in for the image, marked busy, until the promise settles', () => {
        render(
            <ImageLink
                href="#profile"
                image={
                    new Promise<string | null>(() => {
                        // Never settles
                    })
                }
                imageAltText="Avatar"
            />,
        );

        const link = screen.getByRole('link', { name: 'Avatar' });
        const standIn = within(link).getByRole('img', { name: 'Avatar' });
        expect(standIn).toHaveAttribute('aria-busy', 'true');
        expect(standIn).not.toHaveAttribute('src');
    });

    test('show the image a promise resolves to', async () => {
        await renderSettled(
            <ImageLink
                href="#profile"
                image={Promise.resolve('avatar.png')}
                imageAltText="Avatar"
            />,
        );

        expect(screen.getByRole('img', { name: 'Avatar' })).toHaveAttribute(
            'src',
            'avatar.png',
        );
    });

    test('stop loading with no picture when the promise has no image', async () => {
        await renderSettled(
            <ImageLink
                href="#profile"
                image={Promise.resolve(null)}
                imageAltText="Avatar"
            />,
        );

        const standIn = screen.getByRole('img', { name: 'Avatar' });
        expect(standIn).not.toHaveAttribute('aria-busy');
        expect(standIn).not.toHaveAttribute('src');
    });

    test('keep the same link while its image loads, so focus stays on it', async () => {
        let resolveImage: (src: string) => void = () => undefined;
        await renderSettled(
            <ImageLink
                href="#profile"
                image={
                    new Promise<string | null>((resolve) => {
                        resolveImage = resolve;
                    })
                }
                imageAltText="Avatar"
            />,
        );
        const link = screen.getByRole('link', { name: 'Avatar' });
        link.focus();

        await act(async () => {
            resolveImage('avatar.png');
            await Promise.resolve();
        });

        expect(within(link).getByRole('img')).toHaveAttribute(
            'src',
            'avatar.png',
        );
        expect(screen.getByRole('link', { name: 'Avatar' })).toBe(link);
        expect(link).toHaveFocus();
    });
});
