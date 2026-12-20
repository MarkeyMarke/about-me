import { act, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { LoadingText } from '../LoadingText';
import styles from '../__styles__/LoadingText.module.scss';

const { placeholder, loaded } = styles as Record<
    'placeholder' | 'loaded',
    string
>;

// Renders, then lets a promise that has already settled show
const renderSettled = async (ui: ReactElement) => {
    await act(async () => {
        render(ui);
        await Promise.resolve();
    });
};

const sentence = (name: string) => (
    <>
        Hello, <a href="#profile">{name}</a>.
    </>
);

describe('LoadingText', () => {
    test('show the placeholder as hidden bars while the promise is pending', () => {
        const { container } = render(
            <p>
                <LoadingText
                    data={
                        new Promise<string>(() => {
                            // Never settles
                        })
                    }
                    placeholder={sentence('placeholder')}
                >
                    {(name) => sentence(name)}
                </LoadingText>
            </p>,
        );

        const bars = container.querySelector(`.${placeholder}`);
        expect(bars).toHaveAttribute('aria-hidden', 'true');
        // Keeps links in the placeholder out of the Tab order
        expect(bars).toHaveAttribute('inert');
        expect(bars).toHaveTextContent('Hello, placeholder.');
        expect(container.querySelector('[aria-busy="true"]')).toContainElement(
            bars as HTMLElement,
        );
        expect(screen.getByText('Loading')).toBeInTheDocument();
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });

    test('fade in the text for the value the promise resolves to', async () => {
        await renderSettled(
            <p>
                <LoadingText
                    data={Promise.resolve('Mark')}
                    placeholder={sentence('placeholder')}
                >
                    {(name) => sentence(name)}
                </LoadingText>
            </p>,
        );

        const paragraph = screen.getByText(
            (_, element) => element?.tagName === 'P',
        );
        expect(paragraph).toHaveTextContent('Hello, Mark.');
        expect(paragraph.querySelector(`.${loaded}`)).toBeInTheDocument();
        expect(paragraph.querySelector('[aria-busy]')).not.toBeInTheDocument();
        expect(screen.queryByText('Loading')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Mark' })).toBeInTheDocument();
    });
});
