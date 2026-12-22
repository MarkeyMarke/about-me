import { act, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { LoadingText } from '../LoadingText';

// Renders, then lets a promise that has already settled show
const renderSettled = async (ui: ReactElement) => {
    await act(async () => {
        render(ui);
        await Promise.resolve();
    });
};

const createSentence = (name: string) => (
    <>
        Hello, <a href="#profile">{name}</a>.
    </>
);

describe('LoadingText', () => {
    test('announce loading and hide the placeholder while the promise is pending', () => {
        render(
            <p>
                <LoadingText
                    data={
                        new Promise<string>(() => {
                            // Never settles
                        })
                    }
                    placeholder={createSentence('placeholder')}
                >
                    {(name) => createSentence(name)}
                </LoadingText>
            </p>,
        );

        // Screen readers hear "Loading" in a part of the page marked busy
        expect(
            screen.getByText('Loading', { selector: '[aria-busy="true"] *' }),
        ).toBeInTheDocument();
        // The placeholder shows, but screen readers skip it and inert keeps
        // its links out of the Tab order
        expect(
            screen.getByRole('paragraph', { hidden: true }),
        ).toHaveTextContent('Hello, placeholder.');
        expect(
            screen.getByRole('link', { hidden: true, name: 'placeholder' }),
        ).toBeInTheDocument();
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
        expect(
            screen.getByText('placeholder', {
                selector: '[aria-hidden="true"][inert] *',
            }),
        ).toBeInTheDocument();
    });

    test('show the text for the value the promise resolves to', async () => {
        await renderSettled(
            <p>
                <LoadingText
                    data={Promise.resolve('Mark')}
                    placeholder={createSentence('placeholder')}
                >
                    {(name) => createSentence(name)}
                </LoadingText>
            </p>,
        );

        expect(screen.getByRole('paragraph')).toHaveTextContent('Hello, Mark.');
        expect(screen.queryByText('Loading')).not.toBeInTheDocument();
        expect(
            screen.queryByText('Mark', { selector: '[aria-busy] *' }),
        ).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Mark' })).toBeInTheDocument();
    });
});
