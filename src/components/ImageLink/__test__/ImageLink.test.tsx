import { act, render, screen, within } from '@testing-library/react';
import type { ReactElement } from 'react';
import { ImageLink } from '../ImageLink';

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
                image="logo.png"
                imageAltText="Alt text"
                label="Destination"
            />,
        );
        // Starts with the words shown on hover, for voice control users
        const link = screen.getByRole('link', {
            name: 'More info: Destination',
        });
        expect(link).toHaveAttribute('href', '#anHref');
        expect(within(link).getByRole('img')).toHaveAttribute(
            'alt',
            'Alt text',
        );
        expect(container).toHaveTextContent('Sub text');
    });

    // How the picture loads is LoadingImage's job, tested there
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
                label="My profile"
            />,
        );
        const link = screen.getByRole('link', {
            name: 'More info: My profile',
        });
        link.focus();

        await act(async () => {
            resolveImage('avatar.png');
            await Promise.resolve();
        });

        expect(within(link).getByRole('img')).toHaveAttribute(
            'src',
            'avatar.png',
        );
        expect(
            screen.getByRole('link', { name: 'More info: My profile' }),
        ).toBe(link);
        expect(link).toHaveFocus();
    });
});
