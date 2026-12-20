import { act, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { LoadingImage } from '../LoadingImage';

// Renders, then lets an image promise that has already settled show
const renderSettled = async (ui: ReactElement) => {
    await act(async () => {
        render(ui);
        await Promise.resolve();
    });
};

describe('LoadingImage', () => {
    test('stand in for the image, marked busy, until the promise settles', () => {
        render(
            <LoadingImage
                image={
                    new Promise<string | null>(() => {
                        // Never settles
                    })
                }
                alt="Avatar"
            />,
        );

        const standIn = screen.getByRole('img', { name: 'Avatar' });
        expect(standIn).toHaveAttribute('aria-busy', 'true');
        expect(standIn).not.toHaveAttribute('src');
    });

    test('show the image a promise resolves to', async () => {
        await renderSettled(
            <LoadingImage image={Promise.resolve('avatar.png')} alt="Avatar" />,
        );

        const image = screen.getByRole('img', { name: 'Avatar' });
        expect(image).toHaveAttribute('src', 'avatar.png');
        expect(image).not.toHaveAttribute('aria-busy');
    });

    test('stop loading with no picture when the promise has no image', async () => {
        await renderSettled(
            <LoadingImage image={Promise.resolve(null)} alt="Avatar" />,
        );

        const standIn = screen.getByRole('img', { name: 'Avatar' });
        expect(standIn).not.toHaveAttribute('aria-busy');
        expect(standIn).not.toHaveAttribute('src');
        // A plain disc named for screen readers, not a broken <img>, which
        // would take its name from alt
        expect(standIn).toHaveAttribute('aria-label', 'Avatar');
        expect(standIn).not.toHaveAttribute('alt');
    });
});
