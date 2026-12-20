import { act, render, screen, within } from '@testing-library/react';
import type { ReactElement } from 'react';
import { ImageLink } from '../ImageLink';
import sjsuLogo from '../../../images/sjsuLogo.png';
import styles from '../__styles__/ImageLink.module.scss';

const { photo, loading, missing, fadeIn } = styles as Record<
    'photo' | 'loading' | 'missing' | 'fadeIn',
    string
>;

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

    test('fill the circle with a photo', () => {
        const { unmount } = render(
            <ImageLink
                href="#anHref"
                image={sjsuLogo}
                imageAltText="Avatar"
                imageFit="photo"
            />,
        );
        expect(screen.getByRole('img')).toHaveClass(photo);
        unmount();

        render(
            <ImageLink href="#anHref" image={sjsuLogo} imageAltText="Logo" />,
        );
        expect(screen.getByRole('img')).not.toHaveClass(photo);
    });

    test('shimmer until the image promise settles, keeping the link named', () => {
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
        expect(link.querySelector('img')).not.toBeInTheDocument();
        expect(within(link).getByRole('img', { name: 'Avatar' })).toHaveClass(
            loading,
        );
    });

    test('fade in the image a promise resolves to', async () => {
        await renderSettled(
            <ImageLink
                href="#profile"
                image={Promise.resolve('avatar.png')}
                imageAltText="Avatar"
            />,
        );

        const image = screen.getByRole('img', { name: 'Avatar' });
        expect(image).toHaveAttribute('src', 'avatar.png');
        expect(image).toHaveClass(fadeIn);
    });

    test('show a plain disc when the promise has no image', async () => {
        await renderSettled(
            <ImageLink
                href="#profile"
                image={Promise.resolve(null)}
                imageAltText="Avatar"
            />,
        );

        expect(screen.getByRole('img', { name: 'Avatar' })).toHaveClass(
            missing,
        );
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

        expect(link.querySelector('img')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Avatar' })).toBe(link);
        expect(link).toHaveFocus();
    });

    test('show an image without fading it in by default', () => {
        render(
            <ImageLink href="#anHref" image={sjsuLogo} imageAltText="Logo" />,
        );

        expect(screen.getByRole('img')).not.toHaveAttribute('class');
    });
});
